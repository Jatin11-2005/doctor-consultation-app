"use client";

import React, { useState } from "react";
import { userAuthStore } from "@/store/authStore";
import { Separator } from "../ui/separator";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle,
  CreditCard,
  Loader2,
  Shield,
  XCircle,
} from "lucide-react";
import { Progress } from "../ui/progress";
import { Button } from "../ui/button";

interface PaymentStepInterface {
  selectedDate: Date | undefined;
  selectedSlot: string;
  consultationType: string;
  doctorName: string;
  slotDuration: number;
  consultationFee: number;
  isProcessing: boolean;
  onBack: () => void;
  onConfirm: () => void;
  onPaymentSuccess?: (appointment: any) => void;
  loading: boolean;
  appointmentId?: string;
  patientName?: string;
}

const PayementStep = ({
  selectedDate,
  selectedSlot,
  consultationType,
  doctorName,
  slotDuration,
  consultationFee,
  isProcessing,
  onBack,
  onConfirm,
  onPaymentSuccess,
  loading,
  appointmentId,
  patientName,
}: PaymentStepInterface) => {
  const { user } = userAuthStore();

  const [paymentStatus, setPaymentStatus] = useState<
    "idle" | "processing" | "success" | "failed"
  >("idle");

  const [error, setError] = useState<string>("");
  const [isPaymentLoading, setIsPaymentLoading] =
    useState<boolean>(false);

  const platformFees = Math.round(consultationFee * 0.1);
  const totalAmount = consultationFee + platformFees;

  // Manual Payment Handler
  const handlePayment = async () => {
    try {
      setIsPaymentLoading(true);
      setError("");
      setPaymentStatus("processing");

      // Fake processing delay
      setTimeout(() => {
        setPaymentStatus("success");

        if (onPaymentSuccess) {
          onPaymentSuccess({
            success: true,
          });
        } else {
          onConfirm();
        }

        setIsPaymentLoading(false);
      }, 2000);
    } catch (error: any) {
      console.error("Payment error", error);

      setError(error.message || "Payment failed");
      setPaymentStatus("failed");
      setIsPaymentLoading(false);
    }
  };

  const handlePaynow = () => {
    handlePayment();
  };

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-2xl font-bold text-gray-900 mb-6">
          Payment & Confirmation
        </h3>

        {/* Booking Summary */}
        <div className="bg-gray-50 rounded-lg p-6 mb-8">
          <h4 className="font-semibold text-gray-900 mb-4">
            Booking Summary
          </h4>

          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Date & Time</span>

              <span className="font-medium">
                {selectedDate?.toLocaleDateString()} at{" "}
                {selectedSlot}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-600">
                Consultation Type
              </span>

              <span className="font-medium">
                {consultationType}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-600">Doctor</span>

              <span className="font-medium">{doctorName}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-600">Duration</span>

              <span className="font-medium">
                {slotDuration} minutes
              </span>
            </div>

            <Separator />

            <div className="flex justify-between">
              <span className="text-gray-600">
                Consultation Fee
              </span>

              <span className="font-medium">
                ₹{consultationFee}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-600">
                Platform Fee
              </span>

              <span className="font-medium">
                ₹{platformFees}
              </span>
            </div>

            <Separator />

            <div className="flex justify-between text-lg">
              <span className="font-semibold">
                Total Amount
              </span>

              <span className="font-bold text-green-600">
                ₹{totalAmount}
              </span>
            </div>
          </div>
        </div>

        {/* UPI PAYMENT */}
        {paymentStatus === "idle" && (
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8 text-center">
            <h4 className="text-xl font-semibold text-blue-900 mb-4">
              Pay using UPI
            </h4>

            <p className="text-gray-700 mb-4">
              Click below to pay using Paytm / GPay / PhonePe
            </p>

            <a
              href={`upi://pay?pa=8925308888@ptaxis&pn=YOURNAME&am=${totalAmount}&cu=INR`}
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition"
            >
              Open UPI App
            </a>

            <p className="text-sm text-gray-500 mt-4">
              After completing payment, click confirmation button below
            </p>
          </div>
        )}

        {/* PAYMENT STATUS */}
        <AnimatePresence mode="wait">
          {paymentStatus === "processing" && (
            <motion.div
              key="processing"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="text-center py-12"
            >
              <Loader2 className="w-12 h-12 mx-auto mb-4 text-blue-600 animate-spin" />

              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                Processing Payment...
              </h4>

              <p className="text-gray-600 mb-4">
                Confirming your appointment
              </p>

              <Progress value={70} className="w-full" />
            </motion.div>
          )}

          {paymentStatus === "success" && (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="text-center py-12"
            >
              <CheckCircle className="w-16 h-16 mx-auto mb-4 text-green-600" />

              <h4 className="text-lg font-semibold text-green-800 mb-2">
                Payment Successful!
              </h4>

              <p className="text-gray-600 mb-4">
                Your appointment has been confirmed
              </p>
            </motion.div>
          )}

          {paymentStatus === "failed" && (
            <motion.div
              key="failed"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="text-center py-12"
            >
              <XCircle className="w-16 h-16 mx-auto mb-4 text-red-600" />

              <h4 className="text-lg font-semibold text-red-800 mb-2">
                Payment Failed!
              </h4>

              <p className="text-gray-600 mb-4">{error}</p>

              <Button
                onClick={() => {
                  setPaymentStatus("idle");
                  setError("");
                }}
                variant="outline"
                className="text-red-600 border-red-600 hover:bg-red-50"
              >
                Try Again
              </Button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* SECURITY */}
        <div className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg mb-8">
          <Shield className="w-6 h-6 text-green-600" />

          <div>
            <p className="font-medium text-green-800">
              Secure Payment
            </p>

            <p>
              Your payment is protected by 256-bit SSL encryption
            </p>
          </div>
        </div>
      </div>

      {/* BUTTONS */}
      {paymentStatus === "idle" && (
        <div className="flex justify-between gap-2">
          <Button
            variant="outline"
            onClick={onBack}
            className="px-8 py-3"
          >
            Back
          </Button>

          <Button
            onClick={handlePaynow}
            disabled={loading || isPaymentLoading}
            className="px-8 py-3 bg-green-600 hover:bg-green-700 text-lg font-semibold"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />

                <span className="text-sm md:text-lg">
                  Booking...
                </span>
              </>
            ) : isPaymentLoading ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />

                <span className="text-sm md:text-lg">
                  Processing...
                </span>
              </>
            ) : (
              <>
                <CreditCard className="w-5 h-5 mr-2" />

                <span className="text-sm md:text-lg">
                  Confirm Payment & Book
                </span>
              </>
            )}
          </Button>
        </div>
      )}
    </div>
  );
};

export default PayementStep;
