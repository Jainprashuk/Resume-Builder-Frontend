import { Inter } from 'next/font/google'
import React from 'react'
import InterviewCard from './InterviewCard'

const page = () => {

  const cards = [
    {
      title: "Forest Adventure",
      src: "https://images.unsplash.com/photo-1518710843675-2540dd79065c?q=80&w=3387&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      description : "lorem ipsum",
      date : "29 may 2023",
      category : "category",
    }
  ]
  return (
    <div>
        <h1>Dashboard</h1>
        <InterviewCard />
    </div>
  )
}

export default page