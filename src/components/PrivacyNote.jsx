import { Shield, Zap } from 'lucide-react';

// Shown at the bottom of the page. Every claim here is true of the code:
// conversion runs on a canvas in the browser, and the site's Content Security
// Policy (connect-src 'self') stops the page from sending data anywhere else.
const PrivacyNote = () => (
  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-t border-gray-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center space-y-6">
        <div className="text-xl text-gray-700 font-medium">
          Your images never leave your browser.
        </div>
        <div className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
          WebPify converts on your own device. Nothing is uploaded, and nothing is stored.
        </div>
        <div className="flex items-center justify-center space-x-8 text-sm text-gray-500">
          <div className="flex items-center space-x-2 bg-white/50 px-3 py-2 rounded-full">
            <Shield className="w-4 h-4 text-green-500" />
            <span className="font-medium">Privacy-focused</span>
          </div>
          <div className="flex items-center space-x-2 bg-white/50 px-3 py-2 rounded-full">
            <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
            <span className="font-medium">No data storage</span>
          </div>
          <div className="flex items-center space-x-2 bg-white/50 px-3 py-2 rounded-full">
            <Zap className="w-4 h-4 text-yellow-500" />
            <span className="font-medium">Instant conversion</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default PrivacyNote;
