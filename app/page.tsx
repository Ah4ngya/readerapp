"use client";

import React, { SetStateAction, useState } from "react";
import ImageToPdf from "./component";
import Dropdown from "./dropdownComponent";
import Dropdown2 from "./dropdownComponent2";
import Dropdown3 from "./dropdownComponent3";


export default function Home() {
  return (
    
    <main>
      <div>
        <section>
          <h1>100% Free Image to PDF Converter</h1>
        </section>
      </div>

      <div>
        <section>
          <p>
            I have gotten fed up with the bait and switch tactic of most 
            converters I have found on the web.
          </p>
          <p>
            It's always either one free conversion or a conversion which is said
            to be free then is locked behind some form of paywall.
          </p>
          <p>
            So I decided to make some good use of my CS knowledge and create
            this free and simple solution to my problem.
          </p>
          <p>
            Feel free to use the service and do not worry, the webiste does not
            take any user information and your files never leave the webpage,
            everything is done on the client-side.
          </p>
        </section>
      </div>
      <button>
        <a href="https://ko-fi.com/ah4ngya" target="blank">
          Bless me with a coffee if you'd like to
        </a>
      </button>

      <div className="converterContainer">
        <ImageToPdf></ImageToPdf>
      </div>
      <div className="faq">
        <button><a href="mailto:nachooisgood@gmail.com" target="blank">Send me feedback and ideas of how I could make this service more useful.</a></button>
        <h3>FAQ - Frequently Asked Questions</h3>
        <div className="dropdownholder">
          <Dropdown></Dropdown>
        </div>
        <div className="dropdownholder">
          {" "}
          <Dropdown2></Dropdown2>
        </div>
        <div className="dropdownholder">
          {" "}
          <Dropdown3></Dropdown3>
        </div>
      </div>

      <footer>aH4ngya - 2026</footer>
    </main>
  );
}
