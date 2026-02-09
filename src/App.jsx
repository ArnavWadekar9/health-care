import { useState } from 'react'
import Sidebar from './components/Sidebar'
import TopBar from './components/TopBar'
import PatientCard from './components/PatientCard'
import VitalSigns from './components/VitalSigns'
import HealthReports from './components/HealthReports'
import MedicalHistory from './components/MedicalHistory'
import UpcomingTests from './components/UpcomingTests'
import HealthStatistics from './components/HealthStatistics'
import Modal from './components/Modal'

function App() {
  const [activeModal, setActiveModal] = useState(null)
  const [modalData, setModalData] = useState(null)

  const openModal = (modalType, data) => {
    setActiveModal(modalType)
    setModalData(data)
  }

  const closeModal = () => {
    setActiveModal(null)
    setModalData(null)
  }

  return (
    <>
      <div id="spline-bg">
        <iframe 
          src='https://my.spline.design/dna-Zwemv2goTd7g6wwh7QeaD6L2/' 
          frameBorder='0' 
          width='100%' 
          height='100%'
        />
      </div>

      <div className="container">
        <Sidebar onNavClick={openModal} />
        
        <main className="main-content">
          <TopBar />
          <PatientCard />
          <VitalSigns onVitalClick={openModal} />
          
          <div className="content-grid">
            <HealthReports onReportClick={openModal} />
            <MedicalHistory onHistoryClick={openModal} />
            <UpcomingTests onTestClick={openModal} />
          </div>

          <HealthStatistics />
        </main>
      </div>

      {activeModal && (
        <Modal 
          type={activeModal} 
          data={modalData} 
          onClose={closeModal} 
        />
      )}
    </>
  )
}

export default App
