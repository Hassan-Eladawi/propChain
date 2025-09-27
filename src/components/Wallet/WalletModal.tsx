import React, { useState, useEffect } from 'react';
import { X, Wallet, Monitor, Loader2, ExternalLink } from 'lucide-react';



const ConnectionModal = ({ isOpen, onClose, onWalletConnected }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Reset state when modal opens
  useEffect(() => {
      if (isOpen) {
          setError(null);
          setLoading(false);
      }
  }, [isOpen]);

  if (!isOpen) return null;

  const { ethereum } = window;
  const isMetaMaskAvailable = !!ethereum;

  const connectWallet = async () => {
    if (!isMetaMaskAvailable) {
      setError("MetaMask not detected. Please install the browser extension.");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const accounts = await ethereum.request({ method: 'eth_requestAccounts' });
      
      if (accounts.length > 0) {
        onWalletConnected(accounts[0]);
        onClose(); // Close modal on successful connection
      } else {
        setError("No accounts found. Please unlock your wallet.");
      }
    } catch (err) {
      if (err.code === 4001) {
        setError("Connection rejected. User denied account access.");
      } else {
        setError(`Connection failed: ${err.message || 'Unknown error'}`);
      }
      console.error("Wallet connection error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-70 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div 
        className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6 relative transform transition-all duration-300 scale-100"
        onClick={e => e.stopPropagation()} // Prevent closing when clicking inside
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-900 p-1 rounded-full hover:bg-gray-100">
          <X size={20} />
        </button>

        <h2 className="text-3xl font-extrabold text-gray-900 mb-2 flex items-center">
            <Wallet className='mr-2 text-emerald-600' size={28} />
            Connect Your Wallet
        </h2>
        <p className="text-gray-500 mb-6">Choose your preferred connection method.</p>

        {isMetaMaskAvailable ? (
          <button
            onClick={connectWallet}
            disabled={loading}
            className="w-full flex items-center justify-center px-4 py-3 border border-transparent text-lg font-semibold rounded-lg shadow-lg text-white bg-orange-500 hover:bg-orange-600 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin mr-3" size={24} /> 
                Awaiting Confirmation...
              </>
            ) : (
              <>
                <Monitor className="mr-3" size={24} />
                Connect with MetaMask
              </>
            )}
          </button>
        ) : (
          <div className="text-center p-4 bg-yellow-50 rounded-lg border border-yellow-200">
             <p className="text-lg font-semibold text-yellow-800 mb-3">MetaMask Not Found</p>
             <p className="text-gray-700 mb-4">You need an Ethereum wallet extension like MetaMask to proceed.</p>
             <a 
                href="https://metamask.io/download/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-flex items-center px-4 py-2 text-sm font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 transition-colors"
             >
                Download MetaMask <ExternalLink size={16} className="ml-2" />
             </a>
          </div>
        )}

        {/* Error Display */}
        {error && (
          <div className="mt-4 p-3 bg-red-100 border border-red-300 text-red-700 rounded-lg">
            <p className="font-semibold text-sm mb-1">Error:</p>
            <p className="text-xs">{error}</p>
          </div>
        )}

      </div>
    </div>
  );
};

export default ConnectionModal;