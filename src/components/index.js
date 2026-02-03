import React, { Suspense, lazy } from 'react';
import Hero from "./Hero";
import Navbar from "./Navbar";
import About from "./About";
import Tech from "./Tech";
import Experience from "./Experience";
import Works from "./Works";
import Feedbacks from "./Feedbacks";
import Contact from "./Contact";
import CanvasLoader from "./Loader";

const EarthCanvas = lazy(() => import('./canvas/Earth'));
const BallCanvas = lazy(() => import('./canvas/Ball'));
const ComputersCanvas = lazy(() => import('./canvas/Computers'));
const StarsCanvas = lazy(() => import('./canvas/Stars'));

export {
  Hero,
  Navbar,
  About,
  Tech,
  Experience,
  Works,
  Feedbacks,
  Contact,
  CanvasLoader,
  EarthCanvas, 
  BallCanvas, 
  ComputersCanvas, 
  StarsCanvas
};
