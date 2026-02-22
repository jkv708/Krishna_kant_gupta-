import { useState } from "react";
import { Calculator, IndianRupee, Calendar, User, Cigarette, Info, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const CalculatorPage = () => {
  const [formData, setFormData] = useState({
    age: 30,
    sumAssured: 5000000,
    policyTerm: 20,
    smokingStatus: "non_smoker",
    planType: "term"
  });
  const [result, setResult] = useState(null);

  const calculatePremium = () => {
    // Premium calculation logic (simplified estimation)
    let basePremium = 0;
    const { age, sumAssured, policyTerm, smokingStatus, planType } = formData;
    
    // Base rate per lakh sum assured per year based on plan type
    const baseRates = {
      term: 8,          // Rs. 8 per lakh per year base
      endowment: 45,    // Rs. 45 per lakh per year base
      money_back: 50,   // Rs. 50 per lakh per year base
      ulip: 35          // Rs. 35 per lakh per year base
    };
    
    const baseRate = baseRates[planType] || 8;
    const sumAssuredInLakhs = sumAssured / 100000;
    
    // Age factor
    let ageFactor = 1;
    if (age < 25) ageFactor = 0.8;
    else if (age >= 25 && age < 35) ageFactor = 1;
    else if (age >= 35 && age < 45) ageFactor = 1.4;
    else if (age >= 45 && age < 55) ageFactor = 2;
    else ageFactor = 2.8;
    
    // Smoking factor
    const smokingFactor = smokingStatus === "smoker" ? 1.5 : 1;
    
    // Term factor (longer term = slightly higher for term plans, lower for savings plans)
    let termFactor = 1;
    if (planType === "term") {
      termFactor = policyTerm <= 15 ? 0.9 : policyTerm <= 25 ? 1 : 1.1;
    } else {
      termFactor = policyTerm <= 15 ? 1.1 : policyTerm <= 25 ? 1 : 0.95;
    }
    
    // Calculate annual premium
    basePremium = baseRate * sumAssuredInLakhs * ageFactor * smokingFactor * termFactor;
    
    // Round to nearest 100
    basePremium = Math.round(basePremium / 100) * 100;
    
    // Calculate other modes
    const monthlyPremium = Math.round((basePremium / 12) * 1.05);
    const quarterlyPremium = Math.round((basePremium / 4) * 1.03);
    const halfYearlyPremium = Math.round((basePremium / 2) * 1.02);
    
    // Calculate total premium and maturity value (for non-term plans)
    const totalPremium = basePremium * policyTerm;
    let maturityValue = 0;
    if (planType !== "term") {
      // Approximate maturity with bonus (simplified)
      const bonusRate = planType === "endowment" ? 0.04 : planType === "money_back" ? 0.035 : 0.06;
      maturityValue = sumAssured + (sumAssured * bonusRate * policyTerm);
    }
    
    setResult({
      annual: basePremium,
      monthly: monthlyPremium,
      quarterly: quarterlyPremium,
      halfYearly: halfYearlyPremium,
      totalPremium,
      maturityValue,
      sumAssured,
      policyTerm,
      planType
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const planTypes = [
    { value: "term", label: "Term Insurance", description: "Pure protection, lowest premium" },
    { value: "endowment", label: "Endowment Plan", description: "Protection + Savings" },
    { value: "money_back", label: "Money Back Plan", description: "Regular payouts + Protection" },
    { value: "ulip", label: "ULIP", description: "Market-linked returns + Protection" },
  ];

  const whatsappMessage = encodeURIComponent(
    `Hi, I calculated premium for ${formData.sumAssured / 100000} Lakh coverage, ${formData.policyTerm} years term. Please help me find the best plan.`
  );

  return (
    <div className="min-h-screen bg-slate-50" data-testid="calculator-page">
      {/* Header */}
      <section className="hero-gradient text-white py-16 md:py-20">
        <div className="container-custom">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-amber-500 flex items-center justify-center">
                <Calculator className="w-6 h-6 text-white" />
              </div>
              <span className="text-amber-300 font-medium">Estimate Your Premium</span>
            </div>
            <h1 
              className="text-4xl md:text-5xl font-bold mb-4"
              style={{ fontFamily: 'Merriweather, serif' }}
            >
              Premium Calculator
            </h1>
            <p className="text-lg text-white/90">
              Get an instant estimate of your LIC insurance premium. 
              This is an approximate calculation - contact me for exact quotes.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section className="py-12 md:py-16">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Input Form */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm">
              <h2 
                className="text-xl font-bold text-gray-900 mb-6"
                style={{ fontFamily: 'Merriweather, serif' }}
              >
                Enter Your Details
              </h2>

              <div className="space-y-6">
                {/* Age */}
                <div>
                  <Label className="flex items-center gap-2 text-gray-700 mb-3">
                    <User className="w-4 h-4" />
                    Your Age: <span className="font-bold text-primary">{formData.age} years</span>
                  </Label>
                  <Slider
                    value={[formData.age]}
                    onValueChange={(value) => setFormData({ ...formData, age: value[0] })}
                    min={18}
                    max={65}
                    step={1}
                    className="w-full"
                    data-testid="age-slider"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>18 years</span>
                    <span>65 years</span>
                  </div>
                </div>

                {/* Sum Assured */}
                <div>
                  <Label className="flex items-center gap-2 text-gray-700 mb-3">
                    <IndianRupee className="w-4 h-4" />
                    Coverage Amount: <span className="font-bold text-primary">{formatCurrency(formData.sumAssured)}</span>
                  </Label>
                  <Slider
                    value={[formData.sumAssured]}
                    onValueChange={(value) => setFormData({ ...formData, sumAssured: value[0] })}
                    min={500000}
                    max={20000000}
                    step={500000}
                    className="w-full"
                    data-testid="sum-assured-slider"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>5 Lakh</span>
                    <span>2 Crore</span>
                  </div>
                </div>

                {/* Policy Term */}
                <div>
                  <Label className="flex items-center gap-2 text-gray-700 mb-3">
                    <Calendar className="w-4 h-4" />
                    Policy Term: <span className="font-bold text-primary">{formData.policyTerm} years</span>
                  </Label>
                  <Slider
                    value={[formData.policyTerm]}
                    onValueChange={(value) => setFormData({ ...formData, policyTerm: value[0] })}
                    min={10}
                    max={40}
                    step={1}
                    className="w-full"
                    data-testid="term-slider"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>10 years</span>
                    <span>40 years</span>
                  </div>
                </div>

                {/* Plan Type */}
                <div>
                  <Label className="text-gray-700 mb-2 block">Plan Type</Label>
                  <Select 
                    value={formData.planType} 
                    onValueChange={(value) => setFormData({ ...formData, planType: value })}
                  >
                    <SelectTrigger data-testid="plan-type-select">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {planTypes.map((plan) => (
                        <SelectItem key={plan.value} value={plan.value}>
                          <div>
                            <span className="font-medium">{plan.label}</span>
                            <span className="text-gray-500 text-xs ml-2">({plan.description})</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Smoking Status */}
                <div>
                  <Label className="text-gray-700 mb-2 block">Smoking Status</Label>
                  <Select 
                    value={formData.smokingStatus} 
                    onValueChange={(value) => setFormData({ ...formData, smokingStatus: value })}
                  >
                    <SelectTrigger data-testid="smoking-select">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="non_smoker">Non-Smoker</SelectItem>
                      <SelectItem value="smoker">Smoker</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button 
                  onClick={calculatePremium}
                  className="w-full rounded-full gap-2"
                  size="lg"
                  data-testid="calculate-btn"
                >
                  <Calculator className="w-5 h-5" />
                  Calculate Premium
                </Button>
              </div>
            </div>

            {/* Results */}
            <div className="space-y-6">
              {result ? (
                <>
                  <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm" data-testid="result-card">
                    <h2 
                      className="text-xl font-bold text-gray-900 mb-6"
                      style={{ fontFamily: 'Merriweather, serif' }}
                    >
                      Estimated Premium
                    </h2>

                    <div className="grid sm:grid-cols-2 gap-4 mb-6">
                      <div className="bg-primary/5 rounded-xl p-4 text-center">
                        <p className="text-sm text-gray-500 mb-1">Annual Premium</p>
                        <p className="text-2xl font-bold text-primary">
                          {formatCurrency(result.annual)}
                        </p>
                      </div>
                      <div className="bg-green-50 rounded-xl p-4 text-center">
                        <p className="text-sm text-gray-500 mb-1">Monthly Premium</p>
                        <p className="text-2xl font-bold text-green-600">
                          {formatCurrency(result.monthly)}
                        </p>
                      </div>
                      <div className="bg-slate-50 rounded-xl p-4 text-center">
                        <p className="text-sm text-gray-500 mb-1">Quarterly</p>
                        <p className="text-xl font-semibold text-gray-700">
                          {formatCurrency(result.quarterly)}
                        </p>
                      </div>
                      <div className="bg-slate-50 rounded-xl p-4 text-center">
                        <p className="text-sm text-gray-500 mb-1">Half-Yearly</p>
                        <p className="text-xl font-semibold text-gray-700">
                          {formatCurrency(result.halfYearly)}
                        </p>
                      </div>
                    </div>

                    {result.planType !== "term" && (
                      <div className="border-t border-gray-100 pt-6">
                        <h3 className="font-semibold text-gray-900 mb-4">Policy Summary</h3>
                        <div className="space-y-3 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-500">Sum Assured</span>
                            <span className="font-medium">{formatCurrency(result.sumAssured)}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-500">Total Premium ({result.policyTerm} years)</span>
                            <span className="font-medium">{formatCurrency(result.totalPremium)}</span>
                          </div>
                          <div className="flex justify-between text-green-600">
                            <span>Approx. Maturity Value</span>
                            <span className="font-bold">{formatCurrency(result.maturityValue)}</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* CTA */}
                  <div className="bg-gradient-to-br from-primary to-blue-700 rounded-2xl p-6 text-white text-center">
                    <h3 className="font-bold text-lg mb-2">Like This Estimate?</h3>
                    <p className="text-white/80 text-sm mb-4">
                      Get exact quotes and personalized recommendations
                    </p>
                    <a
                      href={`https://wa.me/919977186988?text=${whatsappMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button className="bg-[#25D366] hover:bg-[#128C7E] rounded-full gap-2">
                        <MessageCircle className="w-5 h-5" />
                        Get Exact Quote
                      </Button>
                    </a>
                  </div>
                </>
              ) : (
                <div className="bg-white rounded-2xl p-8 shadow-sm text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <Calculator className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Enter Your Details
                  </h3>
                  <p className="text-gray-500 text-sm">
                    Adjust the sliders and click Calculate to see your estimated premium
                  </p>
                </div>
              )}

              {/* Disclaimer */}
              <div className="bg-amber-50 rounded-xl p-4 border border-amber-100">
                <div className="flex items-start gap-3">
                  <Info className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-amber-800">
                    <strong>Disclaimer:</strong> This is an approximate estimate for illustrative purposes. 
                    Actual premium may vary based on specific plan, underwriting, and other factors. 
                    Please contact me for accurate quotes.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CalculatorPage;
