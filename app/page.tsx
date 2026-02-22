"use client";
import React, { useState } from 'react';

export default function RankingApp() {
  const [items, setItems] = useState<{name: string, votes: number}[]>([]);
  const [input, setInput] = useState("");

  const handlePost = () => {
    if (!input) return;
    const newList = [...items, { name: input, votes: 0 }];
    setItems(newList.sort((a, b) => b.votes - a.votes));
    setInput("");
  };

  const handleVote = (index: number) => {
    const newList = [...items];
    newList[index].votes += 1;
    setItems(newList.sort((a, b) => b.votes - a.votes));
  };

  return (
    <main className="min-h-screen bg-gray-100 p-8 flex flex-col items-center">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-6">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-2 text-black">🔥 匿名・不評ランキング</h1>
        <p className="text-center text-gray-500 mb-8 text-sm">一度刻まれた記録は、このページを閉じるまで消えません。</p>
        
        <div className="flex gap-2 mb-8">
          <input 
            className="flex-1 p-3 border-2 border-gray-200 rounded-lg outline-none text-black"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="対象の名前を入力（例：YouTuber A）"
          />
          <button 
            onClick={handlePost} 
            className="bg-black text-white px-6 py-3 rounded-lg font-bold hover:bg-gray-800"
          >
            刻む
          </button>
        </div>

        <div className="space-y-4">
          {items.map((item, index) => (
            <div key={index} className="flex justify-between items-center p-4 bg-gray-50 rounded-xl border-l-4 border-black">
              <span className="text-lg font-medium text-gray-700">
                <span className="text-2xl mr-3">{index + 1}位</span>
                {item.name}
              </span>
              <button 
                onClick={() => handleVote(index)} 
                className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-bold"
              >
                不評票: {item.votes}
              </button>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}