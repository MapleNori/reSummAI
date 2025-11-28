import { Link } from 'react-router-dom';
import { ArrowUpTrayIcon, ChartBarIcon } from '@heroicons/react/24/outline';

export default function Home() {
  return (
    <div className="text-center py-12 px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-6">Medical Report Analyzer</h1>
      <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
        Upload your medical reports and get instant AI-powered analysis of your health parameters.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <Link 
          to="/analyze"
          className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col items-center"
        >
          <div className="bg-blue-100 p-4 rounded-full mb-4">
            <ArrowUpTrayIcon className="h-10 w-10 text-blue-600" />
          </div>
          <h2 className="text-xl font-semibold mb-2">Upload Report</h2>
          <p className="text-gray-600">Upload your medical report image or PDF for analysis</p>
        </Link>
        
        <div className="bg-white p-8 rounded-xl shadow-md flex flex-col items-center">
          <div className="bg-green-100 p-4 rounded-full mb-4">
            <ChartBarIcon className="h-10 w-10 text-green-600" />
          </div>
          <h2 className="text-xl font-semibold mb-2">View Analysis</h2>
          <p className="text-gray-600">See detailed analysis of your health parameters</p>
        </div>
      </div>
      
      <div className="mt-16">
        <h2 className="text-2xl font-semibold mb-6">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            {
              title: 'Upload',
              description: 'Upload your medical report in image or PDF format.'
            },
            {
              title: 'Analyze',
              description: 'Our AI extracts and analyzes your health parameters.'
            },
            {
              title: 'Results',
              description: 'Get clear, easy-to-understand health insights.'
            }
          ].map((step, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <div className="bg-blue-100 text-blue-600 w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mb-4 mx-auto">
                {index + 1}
              </div>
              <h3 className="text-lg font-medium mb-2">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
