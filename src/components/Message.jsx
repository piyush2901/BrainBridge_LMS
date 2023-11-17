import React from 'react'
import { truncateText } from '../utils/truncateText'

export default function Message({message, isYou}) {
  return (
    <div class="grid justify-items-start" >
      <div className={`grid relative mt-5 grid-rows-3 w-70 px-3 py-2 rounded-lg bg-indigo-500 ${isYou ? "bg-lime-200" : ""}`}>
        <div className={`font-normal text-base justify-self-start bg-slate-500 mb-2`}>
          <span>{message.username}</span>
          <div class="justify-items-start text-left break-words text-base">{truncateText(message.txt)}</div>
        </div>
      </div>
    </div>
  )
}
