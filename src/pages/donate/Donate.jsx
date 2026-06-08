import React, { useState } from 'react';
import { FiHeart, FiGift, FiCreditCard, FiSmartphone, FiCheckCircle } from 'react-icons/fi';
import { useCMSStore } from '../../store/useCMSStore';
import PageTransition from '../../components/PageTransition';

const Donate = () => {
  const addDonation = useCMSStore((state) => state.addDonation);

  const [selectedAmount, setSelectedAmount] = useState(25);
  const [customAmount, setCustomAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('EcoCash');
  const [donorDetails, setDonorDetails] = useState({ name: '', isAnonymous: false, message: '' });
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [receipt, setReceipt] = useState(null);

  const amounts = [10, 25, 50, 100, 250];

  const handleAmountClick = (amount) => {
    setSelectedAmount(amount);
    setCustomAmount('');
  };

  const handleCustomAmountChange = (e) => {
    const val = e.target.value;
    setCustomAmount(val);
    setSelectedAmount(null);
  };

  const handleDonateSubmit = (e) => {
    e.preventDefault();
    const finalAmount = selectedAmount || parseFloat(customAmount);
    
    if (isNaN(finalAmount) || finalAmount <= 0) {
      alert("Please enter a valid donation amount.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      const transaction = {
        name: donorDetails.isAnonymous ? 'Anonymous Donor' : donorDetails.name || 'Anonymous Donor',
        amount: finalAmount,
        paymentMethod: paymentMethod,
        message: donorDetails.message || 'God bless your music ministry!'
      };

      // Add to store ledger
      addDonation(transaction);
      
      setReceipt(transaction);
      setSuccess(true);
      
      // Reset form
      setDonorDetails({ name: '', isAnonymous: false, message: '' });
      setCustomAmount('');
      setSelectedAmount(25);
    }, 2000);
  };

  return (
    <PageTransition>
      {/* Header banner */}
      <section className="relative py-16 bg-navy-950 border-b border-white/5">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1440&q=80')] bg-cover bg-center opacity-10" />
        <div className="relative max-w-4xl mx-auto px-4 text-center space-y-4">
          <span className="text-xs text-primary font-bold uppercase tracking-widest">Support the Chorale</span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">Partner in Mission</h1>
          <p className="text-slate-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            Your support finances high-fidelity studio microphones, sheet music production, and rural community concert travels.
          </p>
        </div>
      </section>

      {/* Main Form container */}
      <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {success && receipt ? (
          <div className="max-w-md mx-auto glass-panel p-8 sm:p-10 rounded-3xl text-center space-y-6 border border-secondary/20 shadow-2xl">
            <FiCheckCircle className="mx-auto text-secondary text-6xl animate-bounce" />
            <h2 className="text-xl font-bold text-white">Donation Successful!</h2>
            <p className="text-slate-400 text-xs leading-relaxed">
              We are extremely grateful for your generosity, <span className="text-white font-bold">{receipt.name}</span>. Your gift of <span className="text-primary font-extrabold">${receipt.amount.toFixed(2)} USD</span> has been registered to support our sacred music mission.
            </p>
            
            <div className="border-t border-b border-white/5 py-4 text-left space-y-2 text-xs">
              <p className="text-slate-500">Method: <span className="text-white font-semibold">{receipt.paymentMethod}</span></p>
              <p className="text-slate-500">Message: <span className="text-white italic">"{receipt.message}"</span></p>
              <p className="text-slate-500">Date: <span className="text-white font-semibold">Just now</span></p>
            </div>

            <button
              onClick={() => setSuccess(false)}
              className="w-full py-2.5 bg-primary hover:bg-secondary text-navy-900 rounded-xl font-bold text-xs uppercase tracking-wider transition-colors"
            >
              Support Again / Back
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            
            {/* Taglines column */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white">How Your Gift Helps</h2>
              <p className="text-slate-400 text-sm leading-relaxed">
                As a recording group established in 2023, Midlands Catholic Chorale is structured on donations and volunteers. Every dollar contributed goes directly to the materials necessary to maintain vocal excellence and spread scripture.
              </p>
              
              <div className="space-y-4">
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary text-lg flex-shrink-0">
                    <FiGift />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Sponsor Equipment & Production</h4>
                    <p className="text-xs text-slate-500 mt-1 leading-normal">
                      Pays for high-definition microphone setups, audio mixing software licenses, and professional video recordings.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary text-lg flex-shrink-0">
                    <FiSmartphone />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Parish Outreach Transport</h4>
                    <p className="text-xs text-slate-500 mt-1 leading-normal">
                      Covers bus hire and food kits for our missionary outreach trips to Gokwe, Shurugwi, and rural dioceses.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Donation Form column */}
            <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-6 shadow-xl border border-white/5">
              <form onSubmit={handleDonateSubmit} className="space-y-6 text-xs">
                
                {/* 1. Preset selections */}
                <div className="space-y-2">
                  <span className="text-slate-400 font-bold block">1. Select Donation Amount (USD)</span>
                  <div className="grid grid-cols-5 gap-2">
                    {amounts.map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => handleAmountClick(amt)}
                        className={`py-3 rounded-xl font-extrabold transition-all border ${
                          selectedAmount === amt
                            ? 'bg-primary border-primary text-navy-900 glow-primary'
                            : 'bg-navy-900 border-slate-700 text-slate-400 hover:text-white'
                        }`}
                      >
                        ${amt}
                      </button>
                    ))}
                  </div>
                  <div className="relative">
                    <input
                      type="number"
                      placeholder="Or enter custom amount in USD..."
                      value={customAmount}
                      onChange={handleCustomAmountChange}
                      className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2.5 px-4 text-white placeholder-slate-500 focus:outline-none focus:border-primary transition-colors text-xs"
                    />
                  </div>
                </div>

                {/* 2. Donor identifiers */}
                <div className="space-y-4">
                  <span className="text-slate-400 font-bold block">2. Personal Details</span>
                  <div className="space-y-2">
                    <div className="space-y-1 bg-transparent">
                      <label htmlFor="donor-name" className="text-slate-400 font-semibold block">Donor Name</label>
                      <input
                        id="donor-name"
                        type="text"
                        disabled={donorDetails.isAnonymous}
                        placeholder={donorDetails.isAnonymous ? 'Anonymous' : 'Enter name (optional)'}
                        value={donorDetails.name}
                        onChange={(e) => setDonorDetails({ ...donorDetails, name: e.target.value })}
                        className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2.5 px-4 text-white placeholder-slate-500 focus:outline-none focus:border-primary transition-colors disabled:opacity-40"
                      />
                    </div>
                    <label className="flex items-center space-x-2 text-slate-400 select-none cursor-pointer">
                      <input
                        type="checkbox"
                        checked={donorDetails.isAnonymous}
                        onChange={(e) => setDonorDetails({ ...donorDetails, isAnonymous: e.target.checked })}
                        className="rounded bg-navy-900 border-slate-700 text-primary focus:ring-0 cursor-pointer"
                      />
                      <span>Donate Anonymously</span>
                    </label>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="donor-msg" className="text-slate-400 font-semibold block">Blessing Dedication</label>
                    <textarea
                      id="donor-msg"
                      rows={3}
                      placeholder="Add a prayer request or dedication..."
                      value={donorDetails.message}
                      onChange={(e) => setDonorDetails({ ...donorDetails, message: e.target.value })}
                      className="w-full bg-navy-900 border border-slate-700 rounded-xl py-2.5 px-4 text-white placeholder-slate-500 focus:outline-none focus:border-primary transition-colors resize-none"
                    />
                  </div>
                </div>

                {/* 3. Payment Method */}
                <div className="space-y-3">
                  <span className="text-slate-400 font-bold block">3. Select Payment Gateway</span>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { name: 'EcoCash', icon: <FiSmartphone /> },
                      { name: 'ZIPIT Transfer', icon: <FiCreditCard /> },
                      { name: 'Visa Card', icon: <FiCreditCard /> },
                      { name: 'MasterCard', icon: <FiCreditCard /> }
                    ].map((gateway) => (
                      <button
                        key={gateway.name}
                        type="button"
                        onClick={() => setPaymentMethod(gateway.name)}
                        className={`py-3 px-4 rounded-xl font-bold transition-all border flex items-center space-x-2 justify-center ${
                          paymentMethod === gateway.name
                            ? 'bg-secondary/10 border-secondary text-secondary'
                            : 'bg-navy-900 border-slate-700 text-slate-400 hover:text-white'
                        }`}
                      >
                        {gateway.icon}
                        <span>{gateway.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-gradient-to-r from-primary to-secondary text-navy-900 rounded-xl font-extrabold uppercase tracking-wider hover:from-white hover:to-white transition-all duration-300 disabled:opacity-50 flex items-center justify-center space-x-2"
                >
                  <FiHeart className="animate-pulse" />
                  <span>{loading ? 'Processing Transaction...' : 'Submit Sponsorship'}</span>
                </button>

              </form>
            </div>

          </div>
        )}
      </section>
    </PageTransition>
  );
};

export default Donate;
