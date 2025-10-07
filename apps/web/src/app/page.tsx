'use client';

import { Button, Alert } from '@repo/ui';
import { useState } from 'react';

export default function Home() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState('');

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Next.js Web App
        </h1>
        <p className="text-gray-600 mb-8">
          Using shared Button component from @repo/ui
        </p>

        <div className="space-y-6">
          {/* Counter Example */}
          <div className="border border-gray-200 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Counter Example
            </h2>
            <p className="text-3xl font-bold text-blue-600 mb-4">
              Count: {count}
            </p>
            <div className="flex gap-3 flex-wrap">
              <Button
                variant="primary"
                onClick={() => {
                  const newCount = count + 1;
                  setCount(newCount);
                  Alert.success(`Count increased to ${newCount}!`, 'Success');
                }}
              >
                Increment
              </Button>
              <Button
                variant="secondary"
                onClick={() => setCount(count - 1)}
              >
                Decrement
              </Button>
              <Button
                variant="outline"
                onClick={() => setCount(0)}
              >
                Reset
              </Button>
            </div>
          </div>

          {/* Message Example */}
          <div className="border border-gray-200 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Message Example
            </h2>
            {message && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                <p className="text-green-800">{message}</p>
              </div>
            )}
            <div className="flex gap-3 flex-wrap">
              <Button
                variant="primary"
                onClick={() => setMessage('Primary button clicked!')}
              >
                Primary Action
              </Button>
              <Button
                variant="secondary"
                onClick={() => setMessage('Secondary button clicked!')}
              >
                Secondary Action
              </Button>
              <Button
                variant="outline"
                onClick={() => setMessage('Outline button clicked!')}
              >
                Outline Action
              </Button>
            </div>
          </div>

          {/* Disabled State */}
          <div className="border border-gray-200 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Disabled State
            </h2>
            <div className="flex gap-3 flex-wrap">
              <Button variant="primary" disabled>
                Disabled Primary
              </Button>
              <Button variant="secondary" disabled>
                Disabled Secondary
              </Button>
              <Button variant="outline" disabled>
                Disabled Outline
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-sm text-gray-500">
            🚀 This app is part of a Turborepo monorepo with shared UI components
          </p>
        </div>
      </div>
    </main>
  );
}
