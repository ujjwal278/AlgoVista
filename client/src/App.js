import React, { createContext } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './Style/modified.css';
import Home from "./homeComponents/home";
import Navbar from './homeComponents/Navbar';
import About from './homeComponents/about';
// Removed Login and Signup imports
import Authenticate from './Authenticate';
import PathfindingVisualizer from './PathfindingVisualizer/PathfindingVisualizer';
import Sort from "./sortComponents/sort";
import Queen from "./queenComponents/queen";
import ConvexHull from "./convexHullComponents/convexHull";
import BinarySearch from './binarySearchComponent/BinarySearch';
import RecursiveSort from "./recursiveSortComponents/recursiveSort";

export const Url = createContext();

function App() {
    return (
        <Url.Provider value={'https://algoviz-vbspu.herokuapp.com/api'}>
            <BrowserRouter>
                <Navbar />
                <Routes>
                    <Route path='/pathfinder' element={<PathfindingVisualizer />} />
                    <Route path='/sort' element={<Sort />} />
                    <Route path='/nqueen' element={<Queen />} />
                    <Route path='/convexhull' element={<ConvexHull />} />
                    <Route path='/binarysearch' element={<BinarySearch />} />
                    <Route path='/recursivesort' element={<RecursiveSort />} />
                    <Route path='/Authenticate' element={<Authenticate />} />
                    {/* Removed login and signup routes */}
                    <Route path='/about' element={<About />} />
                    <Route path='/' element={<Home />} />
                </Routes>
            </BrowserRouter>
        </Url.Provider>
    );
}

export default App;
