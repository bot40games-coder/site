"use client"

import { Button } from "@/components/ui/button"
import { useState } from "react"

export default function Home() {
  const [showInstructions, setShowInstructions] = useState(false)

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse"
          style={{ animationDuration: "4s" }}
        ></div>
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse"
          style={{ animationDuration: "6s", animationDelay: "1s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 w-96 h-96 bg-pink-600/15 rounded-full blur-3xl animate-pulse"
          style={{ animationDuration: "5s", animationDelay: "2s" }}
        ></div>
      </div>

      {/* Content with higher z-index */}
      <div className="text-center space-y-8 max-w-2xl relative z-10">
        <h1 className="text-5xl md:text-6xl font-bold text-white">DonutSMP Dupe</h1>

        <p className="text-xl md:text-2xl text-gray-300">The best dupe for Donut SMP</p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button asChild size="lg" className="bg-white text-black hover:bg-gray-200 text-lg px-8 py-6">
            <a href="https://mega.nz/folder/kAkHwSLT#nlL4fiAt_2Ydw727z9lFOA" target="_blank" rel="noopener noreferrer">
              Get Now
            </a>
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="bg-transparent border-white text-white hover:bg-white hover:text-black text-lg px-8 py-6"
            onClick={() => setShowInstructions(!showInstructions)}
          >
            Instructions
          </Button>

          <Button asChild size="lg" className="bg-purple-600 text-white hover:bg-purple-700 text-lg px-8 py-6">
            <a href="https://discord.gg/TV4YE5562e" target="_blank" rel="noopener noreferrer">
              Join Discord
            </a>
          </Button>
        </div>

        {showInstructions && (
          <div className="mt-8 p-6 bg-gray-900 rounded-lg border border-gray-700 text-left">
            <h2 className="text-2xl font-semibold text-white mb-4">Instructions</h2>
            <ol className="list-decimal list-inside space-y-3 text-gray-300">
              <li>Open the downloaded file</li>
              <li>
                Go to the search bar and search{" "}
                <code className="bg-black px-2 py-1 rounded text-purple-400">%appdata%</code>
              </li>
              <li>
                Find the <strong>.minecraft</strong> folder
              </li>
              <li>
                Go to the <strong>mods</strong> folder (if you can't find it, make one)
              </li>
              <li>Paste in the file and start the game</li>
            </ol>
          </div>
        )}
      </div>
    </div>
  )
}
