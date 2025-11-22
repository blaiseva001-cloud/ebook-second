import { PaymentForm } from '@/components/payment-form'

export default function Home() {
  return (
    <div className="min-h-screen bg-black py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-yellow-50 mb-2">Secure Payment</h1>
          <p className="text-yellow-700">Complete your purchase safely</p>
        </div>
        <PaymentForm />
      </div>
    </div>
  )
}