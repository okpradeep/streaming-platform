import { Check } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const plans = [
  {
    name: "Basic",
    price: "₹199",
    billing: "per month",
    description: "A great way to enjoy all your favorite shows and movies on your phone or tablet.",
    features: [
      "Fair video quality (720p)",
      "Watch on Mobile & Tablet only",
      "Watch on 1 device at a time",
      "Download on 1 device",
      "Cancel anytime"
    ],
    highlighted: false,
  },
  {
    name: "Standard",
    price: "₹499",
    billing: "per month",
    description: "Our most popular plan. Great video quality for multiple devices.",
    features: [
      "Great video quality (1080p)",
      "Watch on TV, PC, Mobile & Tablet",
      "Watch on 2 devices at a time",
      "Download on 2 devices",
      "Cancel anytime"
    ],
    highlighted: true,
  },
  {
    name: "Premium",
    price: "₹649",
    billing: "per month",
    description: "The ultimate viewing experience with 4K HDR and spatial audio.",
    features: [
      "Best video quality (4K + HDR)",
      "Watch on TV, PC, Mobile & Tablet",
      "Watch on 4 devices at a time",
      "Download on 6 devices",
      "Spatial audio available"
    ],
    highlighted: false,
  }
];

import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import authService from "../services/authService";

export default function Pricing() {
  const { isAuthenticated, updateUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const [loadingPlan, setLoadingPlan] = useState(null);

  const handleSelectPlan = async (planName) => {
    if (!isAuthenticated) {
      navigate("/register");
      return;
    }

    try {
      setLoadingPlan(planName);
      const response = await authService.updatePlan(planName);
      if (response.success) {
        updateUser(response.user);
        navigate("/");
      }
    } catch (error) {
      console.error("Failed to update plan:", error);
      alert("Failed to update plan. Please try again.");
    } finally {
      setLoadingPlan(null);
    }
  };

  return (
    <div className="min-h-screen bg-premium-dark pt-24 pb-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Choose the plan that's right for you
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-400 text-lg max-w-2xl mx-auto"
          >
            Downgrade, upgrade or cancel any time. Enjoy premium entertainment on your terms.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 + 0.2 }}
              className={`relative rounded-2xl p-8 border ${
                plan.highlighted 
                  ? "bg-gradient-to-b from-primary/20 to-premium-dark border-primary shadow-[0_0_30px_rgba(229,9,20,0.2)]" 
                  : "bg-black/40 border-white/10"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-sm font-bold py-1 px-4 rounded-full">
                  MOST POPULAR
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-slate-400 text-sm mb-6 h-10">{plan.description}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  <span className="text-slate-400">/mo</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className={`w-5 h-5 shrink-0 ${plan.highlighted ? "text-primary" : "text-slate-300"}`} />
                    <span className="text-slate-300 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <button 
                onClick={() => handleSelectPlan(plan.name)}
                disabled={loadingPlan === plan.name}
                className={`w-full py-3 rounded-lg font-bold text-center block transition-all ${
                  plan.highlighted 
                    ? "bg-primary hover:bg-primary-hover text-white shadow-lg" 
                    : "bg-white/10 hover:bg-white/20 text-white"
                }`}
              >
                {loadingPlan === plan.name ? "Processing..." : `Select ${plan.name}`}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
