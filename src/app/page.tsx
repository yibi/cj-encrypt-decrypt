'use client';

import { useState } from 'react';
import { encrypt, decrypt, isValidBase64, hasSpaces, hasPlusSigns } from '@/utils/crypto';
import { TEST_CASES } from '@/utils/constants';

type TabType = 'encrypt' | 'decrypt' | 'url-test';

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabType>('encrypt');

  // Encrypt tab state
  const [plainText, setPlainText] = useState('');
  const [encryptKey, setEncryptKey] = useState('sdcd25');
  const [encryptedResult, setEncryptedResult] = useState('');

  // Decrypt tab state
  const [encryptedText, setEncryptedText] = useState('');
  const [decryptKey, setDecryptKey] = useState('sdcd25');
  const [decryptedResult, setDecryptedResult] = useState('');
  const [decryptError, setDecryptError] = useState('');

  // URL Test tab state
  const [urlInput, setUrlInput] = useState('');
  const [parsedParams, setParsedParams] = useState<{
    pos_sales_no?: { raw: string; decoded: string; fixed: string; decrypted: string | null };
    menu_type?: { raw: string; decoded: string; fixed: string; decrypted: string | null };
  }>({});

  const handleEncrypt = () => {
    const result = encrypt(plainText, encryptKey);
    setEncryptedResult(result);
  };

  const handleDecrypt = () => {
    const result = decrypt(encryptedText, decryptKey);
    if (result === null) {
      setDecryptedResult('');
      setDecryptError('Failed to decrypt - invalid key or corrupted data');
    } else {
      setDecryptedResult(result);
      setDecryptError('');
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const parseUrl = () => {
    try {
      const url = new URL(urlInput);
      const params = new URLSearchParams(url.search);

      const posSalesNo = params.get('pos_sales_no');
      const menuType = params.get('menu_type');

      const newParams: typeof parsedParams = {};

      if (posSalesNo) {
        const decoded = decodeURIComponent(posSalesNo);
        const fixed = decoded.replace(/ /g, '+');
        const decrypted = decrypt(fixed, 'sdcd25');
        newParams.pos_sales_no = {
          raw: posSalesNo,
          decoded,
          fixed,
          decrypted
        };
      }

      if (menuType) {
        const decoded = decodeURIComponent(menuType);
        const fixed = decoded.replace(/ /g, '+');
        const decrypted = decrypt(fixed, 'sdcd25');
        newParams.menu_type = {
          raw: menuType,
          decoded,
          fixed,
          decrypted
        };
      }

      setParsedParams(newParams);
    } catch (error) {
      console.error('Invalid URL:', error);
    }
  };

  const loadTestValue = (tab: TabType) => {
    if (tab === 'encrypt') {
      setPlainText(TEST_CASES.working.decrypted || '');
    } else if (tab === 'decrypt') {
      setEncryptedText(TEST_CASES.failing.encrypted);
    } else if (tab === 'url-test') {
      setUrlInput(TEST_CASES.testURL);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Header */}
          <div className="bg-blue-600 text-white p-6">
            <h1 className="text-2xl font-bold text-center">
              AES Encryption/Decryption Tool
            </h1>
            <p className="text-center text-blue-100 mt-2">
              Secret Key: sdcd25
            </p>
          </div>

          {/* Tabs */}
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('encrypt')}
              className={`px-6 py-3 font-medium ${
                activeTab === 'encrypt'
                  ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              Encrypt
            </button>
            <button
              onClick={() => setActiveTab('decrypt')}
              className={`px-6 py-3 font-medium ${
                activeTab === 'decrypt'
                  ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              Decrypt
            </button>
            <button
              onClick={() => setActiveTab('url-test')}
              className={`px-6 py-3 font-medium ${
                activeTab === 'url-test'
                  ? 'bg-blue-50 text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              URL Test
            </button>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {/* Encrypt Tab */}
            {activeTab === 'encrypt' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Plain Text
                  </label>
                  <input
                    type="text"
                    value={plainText}
                    onChange={(e) => setPlainText(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter text to encrypt"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Secret Key
                  </label>
                  <input
                    type="text"
                    value={encryptKey}
                    onChange={(e) => setEncryptKey(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={handleEncrypt}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    Encrypt
                  </button>
                  <button
                    onClick={() => loadTestValue('encrypt')}
                    className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500"
                  >
                    Use Test Value
                  </button>
                </div>

                {encryptedResult && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Encrypted Result
                    </label>
                    <div className="relative">
                      <textarea
                        value={encryptedResult}
                        readOnly
                        className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 font-mono text-sm"
                        rows={3}
                      />
                      <button
                        onClick={() => copyToClipboard(encryptedResult)}
                        className="absolute top-2 right-2 px-2 py-1 bg-gray-600 text-white text-xs rounded hover:bg-gray-700"
                      >
                        Copy
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Decrypt Tab */}
            {activeTab === 'decrypt' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Encrypted Value
                  </label>
                  <input
                    type="text"
                    value={encryptedText}
                    onChange={(e) => setEncryptedText(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter Base64 encrypted value"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Secret Key
                  </label>
                  <input
                    type="text"
                    value={decryptKey}
                    onChange={(e) => setDecryptKey(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={handleDecrypt}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    Decrypt
                  </button>
                  <button
                    onClick={() => loadTestValue('decrypt')}
                    className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500"
                  >
                    Test Failing Value
                  </button>
                </div>

                {decryptedResult && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Decrypted Result
                    </label>
                    <div className="p-3 bg-green-50 border border-green-200 rounded-md">
                      <p className="text-green-800 font-mono">{decryptedResult}</p>
                    </div>
                    <p className="text-green-600 text-sm mt-1">✅ Success</p>
                  </div>
                )}

                {decryptError && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Decryption Result
                    </label>
                    <div className="p-3 bg-red-50 border border-red-200 rounded-md">
                      <p className="text-red-800">{decryptError}</p>
                    </div>
                    <p className="text-red-600 text-sm mt-1">❌ Failed</p>
                  </div>
                )}
              </div>
            )}

            {/* URL Test Tab */}
            {activeTab === 'url-test' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    QR Code URL
                  </label>
                  <input
                    type="text"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter full QR code URL"
                  />
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={parseUrl}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    Parse URL
                  </button>
                  <button
                    onClick={() => loadTestValue('url-test')}
                    className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500"
                  >
                    Use Test URL
                  </button>
                </div>

                {Object.keys(parsedParams).length > 0 && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Extracted Parameters
                    </label>
                    <div className="space-y-3">
                      {parsedParams.pos_sales_no && (
                        <div className="border rounded-md p-3">
                          <h4 className="font-medium text-gray-900">pos_sales_no</h4>
                          <div className="mt-2 space-y-1 text-sm">
                            <p><span className="font-medium">Raw:</span> <code className="bg-gray-100 px-1 rounded">{parsedParams.pos_sales_no.raw}</code></p>
                            <p><span className="font-medium">Decoded:</span> <code className="bg-gray-100 px-1 rounded">{parsedParams.pos_sales_no.decoded}</code></p>
                            <p><span className="font-medium">After space→+ fix:</span> <code className="bg-blue-100 px-1 rounded">{parsedParams.pos_sales_no.fixed}</code></p>
                            <p><span className="font-medium">Decrypted:</span> <code className={`px-1 rounded ${parsedParams.pos_sales_no.decrypted ? 'bg-green-100' : 'bg-red-100'}`}>{parsedParams.pos_sales_no.decrypted || 'Failed to decrypt'}</code></p>
                          </div>
                        </div>
                      )}

                      {parsedParams.menu_type && (
                        <div className="border rounded-md p-3">
                          <h4 className="font-medium text-gray-900">menu_type</h4>
                          <div className="mt-2 space-y-1 text-sm">
                            <p><span className="font-medium">Raw:</span> <code className="bg-gray-100 px-1 rounded">{parsedParams.menu_type.raw}</code></p>
                            <p><span className="font-medium">Decoded:</span> <code className="bg-gray-100 px-1 rounded">{parsedParams.menu_type.decoded}</code></p>
                            <p><span className="font-medium">After space→+ fix:</span> <code className="bg-blue-100 px-1 rounded">{parsedParams.menu_type.fixed}</code></p>
                            <p><span className="font-medium">Decrypted:</span> <code className={`px-1 rounded ${parsedParams.menu_type.decrypted ? 'bg-green-100' : 'bg-red-100'}`}>{parsedParams.menu_type.decrypted || 'Failed to decrypt'}</code></p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}