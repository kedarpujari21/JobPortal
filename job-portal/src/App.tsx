import { createTheme, MantineProvider, Slider } from '@mantine/core'
import React from 'react'
import '@mantine/core/styles.css';
import '@mantine/carousel/styles.css';
import '@mantine/core/styles.css';
import '@mantine/tiptap/styles.css';
import '@mantine/core/styles.css';
import '@mantine/dates/styles.css';
import HomePage from './Pages/HomePage';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import FindJobs from './Pages/FindJobs';
import Header from './Header/Header';
import Footer from './Footer/Footer';
import FindTalentPage from './Pages/FindTalentPage';
import TalentProfilePage from './Pages/TalentProfilePage';
import PostJobPage from './Pages/PostJobPage';
import JobDescriptionPage from './Pages/JobDescriptionPage';
import ApplyJobPage from './Pages/ApplyJobPage';
import CompanyPage from './Pages/CompanyPage';
import PostedJobPage from './Pages/PostedJobPage';

const App = () => {
  const theme = createTheme({
      colors:{
        'skyGlow': ['#ecfeff','#cffafe','#a5f3fc','#67e8f9','#22d3ee','#06b6d4', '#0891b2','#0e7490','#155e75','#164e63','#083344'],
        'indigoMist':['#f5f6ff','#e0e4ff','#c5cdff','#a0aeff','#7b8eff','#566eff','#3f56e0','#3346b4','#242f6f','#1b214f']
      },
      fontFamily:"poppins,sans-sarif"
    });
  return (
      <MantineProvider defaultColorScheme='dark' theme={theme}>
        <BrowserRouter>

         <div className='relative'>
        <Header/>

        <Routes>
          <Route path='/find-jobs' element={<FindJobs/>}/>
          <Route path='/find-talent' element={<FindTalentPage/>}/>
          <Route path='/talent-profile' element={<TalentProfilePage/>}/>
          <Route path='/jobs' element={<JobDescriptionPage/>}/>
          <Route path='/company' element={<CompanyPage/>}/>
          <Route path='/posted-job' element={<PostedJobPage/>}/>
          <Route path='/apply-job' element={<ApplyJobPage/>}/>
          <Route path='/post-job' element={<PostJobPage/>}/>
          <Route path='*' element={<HomePage/>}/>
        </Routes>

        <Footer/>
        </div>
        </BrowserRouter>
      </MantineProvider>
  )
}

export default App
