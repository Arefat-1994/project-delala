// src/App.tsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// UI Components (ensure these exist in your project)
import { Toaster } from "@/components/ui/toaster";      // optional, remove if not exist
import { Toaster as Sonner } from "@/components/ui/sonner";
 // optional, remove if not exist

// Pages
import Index from "./pages/Index";
import PropertyPage from "./pages/propertyPage";
import CarsPage from "./pages/CarsPage";
import LandPage from "./pages/LandPage";
import GrainPage from "./pages/GrainPage";
import MachinesPage from "./pages/MachinesPage";
import CattlePage from "./pages/CattlePage";
import OtherPage from "./pages/OtherPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";


