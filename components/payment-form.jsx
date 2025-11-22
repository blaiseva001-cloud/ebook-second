'use client'

import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { CreditCard, Home, Lock, CheckCircle } from 'lucide-react'

export function PaymentForm() {
  const [isProcessing, setIsProcessing] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsProcessing(true)
    
    const formData = new FormData(e.target)
    const data = {
      amount: '99.99',
      cardNumber: formData.get('cardNumber'),
      email: formData.get('email'),
      name: formData.get('name')
    }
    
    try {
      const response = await fetch('/api/payment/webhook', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })
      
      const result = await response.json()
      
      if (result.success) {
        setIsSuccess(true)
        console.log('Payment successful:', result)
      } else {
        alert('Payment failed: ' + (result.error || 'Unknown error'))
      }
    } catch (error) {
      console.error('Payment error:', error)
      alert('Payment processing failed')
    } finally {
      setIsProcessing(false)
    }
  }

  if (isSuccess) {
    return (
      <div className="w-full max-w-md mx-auto bg-black rounded-lg shadow-lg p-6 border border-yellow-600">
        <div className="text-center">
          <CheckCircle className="w-16 h-16 text-yellow-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-yellow-600 mb-2">Payment Successful!</h2>
          <p className="text-yellow-600 mb-4">Thank you for your purchase</p>
          <Button 
            onClick={() => setIsSuccess(false)}
            className="bg-yellow-600 hover:bg-yellow-700 text-black"
          >
            Make Another Payment
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full max-w-md mx-auto bg-black rounded-lg shadow-lg p-6 border border-yellow-600">
      <form onSubmit={handleSubmit}>
        <FieldGroup>
          <FieldSet>
            <div className="flex items-center gap-2 mb-2">
              <CreditCard className="w-5 h-5 text-yellow-600" />
              <FieldLegend className="text-yellow-600">Payment Method</FieldLegend>
            </div>
            <FieldDescription className="text-yellow-600 flex items-center gap-1">
              <Lock className="w-4 h-4" />
              All transactions are secure and encrypted
            </FieldDescription>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="name" className="text-yellow-600">
                  Full Name
                </FieldLabel>
                <Input
                  id="name"
                  name="name"
                  placeholder="John Doe"
                  required
                  className="border-yellow-600 bg-black text-yellow-600 placeholder-yellow-400 focus:border-yellow-600 focus:ring-yellow-600"
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="email" className="text-yellow-600">
                  Email
                </FieldLabel>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="john@example.com"
                  required
                  className="border-yellow-600 bg-black text-yellow-600 placeholder-yellow-400 focus:border-yellow-600 focus:ring-yellow-600"
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="cardNumber" className="text-yellow-600">
                  Card Number
                </FieldLabel>
                <Input
                  id="cardNumber"
                  name="cardNumber"
                  placeholder="1234 5678 9012 3456"
                  required
                  className="border-yellow-600 bg-black text-yellow-600 placeholder-yellow-400 focus:border-yellow-600 focus:ring-yellow-600"
                />
                <FieldDescription className="text-yellow-600">
                  Enter your 16-digit card number
                </FieldDescription>
              </Field>
              <div className="grid grid-cols-3 gap-4">
                <Field>
                  <FieldLabel htmlFor="expMonth" className="text-yellow-600">
                    Month
                  </FieldLabel>
                  <Select name="expMonth" defaultValue="">
                    <SelectTrigger id="expMonth" className="border-yellow-600 bg-black text-yellow-600 focus:border-yellow-600 focus:ring-yellow-600">
                      <SelectValue placeholder="MM" />
                    </SelectTrigger>
                    <SelectContent className="bg-black border-yellow-600 text-yellow-600">
                      {Array.from({ length: 12 }, (_, i) => (
                        <SelectItem key={i + 1} value={String(i + 1).padStart(2, '0')} className="text-yellow-600 focus:bg-yellow-600 focus:text-black">
                          {String(i + 1).padStart(2, '0')}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
                <Field>
                  <FieldLabel htmlFor="expYear" className="text-yellow-600">
                    Year
                  </FieldLabel>
                  <Select name="expYear" defaultValue="">
                    <SelectTrigger id="expYear" className="border-yellow-600 bg-black text-yellow-600 focus:border-yellow-600 focus:ring-yellow-600">
                      <SelectValue placeholder="YYYY" />
                    </SelectTrigger>
                    <SelectContent className="bg-black border-yellow-600 text-yellow-600">
                      {Array.from({ length: 6 }, (_, i) => (
                        <SelectItem key={i} value={String(2024 + i)} className="text-yellow-600 focus:bg-yellow-600 focus:text-black">
                          {2024 + i}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
                <Field>
                  <FieldLabel htmlFor="cvv" className="text-yellow-600">
                    CVV
                  </FieldLabel>
                  <Input 
                    id="cvv" 
                    name="cvv" 
                    placeholder="123" 
                    required 
                    className="border-yellow-600 bg-black text-yellow-600 placeholder-yellow-400 focus:border-yellow-600 focus:ring-yellow-600"
                  />
                </Field>
              </div>
            </FieldGroup>
          </FieldSet>
          <FieldSeparator />
          <FieldSet>
            <div className="flex items-center gap-2 mb-2">
              <Home className="w-5 h-5 text-yellow-600" />
              <FieldLegend className="text-yellow-600">Billing Address</FieldLegend>
            </div>
            <FieldDescription className="text-yellow-600">
              The billing address associated with your payment method
            </FieldDescription>
            <FieldGroup>
              <Field orientation="horizontal">
                <Checkbox
                  id="sameAsShipping"
                  defaultChecked
                  className="text-yellow-600 border-yellow-600 data-[state=checked]:bg-yellow-600"
                />
                <FieldLabel
                  htmlFor="sameAsShipping"
                  className="font-normal text-yellow-600"
                >
                  Same as shipping address
                </FieldLabel>
              </Field>
              <Field>
                <FieldLabel htmlFor="address" className="text-yellow-600">
                  Street Address
                </FieldLabel>
                <Input
                  id="address"
                  placeholder="123 Main St"
                  className="border-yellow-600 bg-black text-yellow-600 placeholder-yellow-400 focus:border-yellow-600 focus:ring-yellow-600"
                />
              </Field>
              <div className="grid grid-cols-2 gap-4">
                <Field>
                  <FieldLabel htmlFor="city" className="text-yellow-600">
                    City
                  </FieldLabel>
                  <Input
                    id="city"
                    placeholder="New York"
                    className="border-yellow-600 bg-black text-yellow-600 placeholder-yellow-400 focus:border-yellow-600 focus:ring-yellow-600"
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="zipCode" className="text-yellow-600">
                    ZIP Code
                  </FieldLabel>
                  <Input
                    id="zipCode"
                    placeholder="10001"
                    className="border-yellow-600 bg-black text-yellow-600 placeholder-yellow-400 focus:border-yellow-600 focus:ring-yellow-600"
                  />
                </Field>
              </div>
            </FieldGroup>
          </FieldSet>
          <FieldSet>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="comments" className="text-yellow-600">
                  Additional Comments
                </FieldLabel>
                <Textarea
                  id="comments"
                  placeholder="Add any additional comments or instructions"
                  className="resize-none border-yellow-600 bg-black text-yellow-600 placeholder-yellow-400 focus:border-yellow-600 focus:ring-yellow-600"
                />
              </Field>
            </FieldGroup>
          </FieldSet>
          <Field orientation="horizontal" className="justify-between">
            <Button 
              type="submit" 
              disabled={isProcessing}
              className="bg-yellow-600 hover:bg-yellow-700 text-black disabled:opacity-50"
            >
              {isProcessing ? 'Processing...' : `Pay $99.99`}
            </Button>
            <Button variant="outline" type="button" className="border-yellow-600 text-yellow-600 hover:bg-yellow-600 hover:text-black">
              Cancel
            </Button>
          </Field>
        </FieldGroup>
      </form>
    </div>
  )
}