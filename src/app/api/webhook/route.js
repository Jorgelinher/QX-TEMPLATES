import { NextResponse } from 'next/server'
import { verifyWebhookSignature } from '@/lib/stripe'
import { headers } from 'next/headers'

export async function POST(request) {
  try {
    const body = await request.text()
    const headersList = headers()
    const signature = headersList.get('stripe-signature')

    if (!signature) {
      return NextResponse.json(
        { error: 'No signature provided' },
        { status: 400 }
      )
    }

    const event = verifyWebhookSignature(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET
    )

    // Handle the event
    switch (event.type) {
      case 'checkout.session.completed':
        const session = event.data.object
        console.log('Payment succeeded:', session.id)
        
        // Here you would typically:
        // 1. Save the order to your database
        // 2. Send confirmation email
        // 3. Generate download links
        // 4. Update user's purchase history
        
        // For now, we'll just log the successful payment
        console.log('Order completed:', {
          sessionId: session.id,
          customerEmail: session.customer_email,
          amount: session.amount_total,
          items: session.metadata?.items
        })
        break

      case 'payment_intent.succeeded':
        const paymentIntent = event.data.object
        console.log('PaymentIntent succeeded:', paymentIntent.id)
        break

      case 'payment_intent.payment_failed':
        const failedPayment = event.data.object
        console.log('Payment failed:', failedPayment.id)
        break

      default:
        console.log(`Unhandled event type: ${event.type}`)
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('Webhook error:', error)
    return NextResponse.json(
      { error: 'Webhook handler failed' },
      { status: 400 }
    )
  }
}
