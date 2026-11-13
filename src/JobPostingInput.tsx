import React, { useState } from 'react'

export default function JobPostingInput() {
    const [text, setText] = useState('');
  return (
<div>
    <textarea
  value={text}
  onChange={(e) => setText(e.target.value)}
  placeholder="Enter your text..."
  className="w-full h-32 p-3 border rounded-md resize-y"
/>
<p>Input (visible special characters):</p>
<p className="whitespace-pre-wrap break-all">
  {JSON.stringify(text)}
</p>
        {/* <p>Input: </p>
        <p>{text}</p> */}
</div>
  )
}
