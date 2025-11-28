import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { DocumentTextIcon, XMarkIcon, ArrowPathIcon } from '@heroicons/react/24/outline';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

// Register ChartJS components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function ReportAnalysis() {
  const [file, setFile] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState(null);

  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png'],
      'application/pdf': ['.pdf']
    },
    maxFiles: 1
  });

  const removeFile = () => {
    setFile(null);
    setAnalysis(null);
  };

  const analyzeReport = async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append('report', file);

    try {
      setIsAnalyzing(true);
      const response = await axios.post('/api/reports/analyze', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      setAnalysis(response.data.data);
      toast.success('Analysis completed successfully!');
    } catch (error) {
      console.error('Error analyzing report:', error);
      toast.error(error.response?.data?.message || 'Failed to analyze report');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'high':
        return 'bg-red-100 text-red-800';
      case 'low':
        return 'bg-blue-100 text-blue-800';
      case 'normal':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // Prepare data for the chart
  const chartData = {
    labels: analysis?.map(item => item.parameter) || [],
    datasets: [
      {
        label: 'Value',
        data: analysis?.map(item => parseFloat(item.value)) || [],
        backgroundColor: analysis?.map(item => 
          item.status?.toLowerCase() === 'high' ? '#ef4444' : 
          item.status?.toLowerCase() === 'low' ? '#3b82f6' : 
          '#10b981'
        ),
        borderWidth: 1,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: (context) => {
            const dataIndex = context.dataIndex;
            const item = analysis[dataIndex];
            return [
              `Value: ${item.value} ${item.unit}`,
              `Range: ${item.range}`,
              `Status: ${item.status}`
            ];
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Value',
        },
      },
    },
  };

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Analyze Medical Report</h1>
      
      {!file ? (
        <div 
          {...getRootProps()} 
          className={`border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-colors ${
            isDragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400'
          }`}
        >
          <input {...getInputProps()} />
          <div className="space-y-4">
            <DocumentTextIcon className="mx-auto h-12 w-12 text-gray-400" />
            <p className="text-lg text-gray-600">
              {isDragActive
                ? 'Drop the file here'
                : 'Drag and drop your medical report here, or click to select'}
            </p>
            <p className="text-sm text-gray-500">Supports JPG, PNG, and PDF files</p>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="p-4 border-b border-gray-200 flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <DocumentTextIcon className="h-6 w-6 text-blue-500" />
                <span className="font-medium text-gray-900">{file.name}</span>
                <span className="text-sm text-gray-500">
                  {(file.size / 1024).toFixed(1)} KB
                </span>
              </div>
              <button
                type="button"
                onClick={removeFile}
                className="text-gray-400 hover:text-gray-500"
              >
                <XMarkIcon className="h-5 w-5" />
              </button>
            </div>
            <div className="p-4 bg-gray-50 flex justify-end">
              <button
                type="button"
                onClick={analyzeReport}
                disabled={isAnalyzing}
                className={`inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                  isAnalyzing ? 'bg-blue-400' : 'bg-blue-600 hover:bg-blue-700'
                } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500`}
              >
                {isAnalyzing ? (
                  <>
                    <ArrowPathIcon className="animate-spin -ml-1 mr-2 h-4 w-4" />
                    Analyzing...
                  </>
                ) : (
                  'Analyze Report'
                )}
              </button>
            </div>
          </div>

          {analysis && (
            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200">
                  <h2 className="text-lg font-medium text-gray-900">Analysis Results</h2>
                </div>
                <div className="p-6">
                  <div className="h-96 mb-8">
                    <Bar data={chartData} options={chartOptions} />
                  </div>
                  
                  <div className="space-y-4">
                    {analysis.map((item, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-medium text-gray-900">{item.parameter}</h3>
                            <p className="text-sm text-gray-500">{item.range}</p>
                          </div>
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}>
                            {item.status}
                          </span>
                        </div>
                        <div className="mt-2">
                          <p className="text-2xl font-bold">
                            {item.value} <span className="text-lg font-normal text-gray-600">{item.unit}</span>
                          </p>
                        </div>
                        <div className="mt-3 text-sm text-gray-600 space-y-1">
                          <p><span className="font-medium">Interpretation:</span> {item.interpretation}</p>
                          <p><span className="font-medium">Recommendation:</span> {item.recommendation}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
