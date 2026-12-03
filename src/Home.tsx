import React, { useState } from "react";
import { Link } from "react-router-dom";
import Nav from "./shared/components/Nav";
import JobPostingInput from "./JobPostingInput";
import HotelSearch from "./hotel/components/HotelSearch";
import MultiInput from "./shared/components/practice/MultiInput";

export default function Home() {
  return (
    <div>
      <p>Home page</p>
      <Nav></Nav>
      <div className="flex gap-4 justify-center">
        <Link to="hotel-management">hotel management </Link>
        <Link to="hotels/1">hotel id:1 </Link>
      </div>
      <HotelSearch></HotelSearch>
      <MultiInput />
      {/* <JobPostingInput></JobPostingInput> */}
    </div>
  );
}
