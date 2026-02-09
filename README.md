# FloraCare Patient Dashboard

A modern, responsive healthcare dashboard built with React and Vite. This application provides a comprehensive view of patient health data, vital signs, medical history, and upcoming appointments.

![FloraCare Dashboard](https://img.shields.io/badge/React-18.2.0-blue) ![Vite](https://img.shields.io/badge/Vite-5.0.8-purple) ![License](https://img.shields.io/badge/license-MIT-green)

## 🌟 Features

- **Patient Overview**: Comprehensive patient information including demographics, BMI, blood group, and contact details
- **Vital Signs Monitoring**: Real-time tracking of:
  - Blood Sugar levels
  - Heart Rate
  - Blood Pressure
  - Hemoglobin levels
- **Health Reports**: Digital storage and access to medical reports and documents
- **Medical History**: Complete record of past conditions and treatments
- **Upcoming Tests**: Schedule and manage upcoming medical tests and appointments
- **Health Statistics**: Visual representations of:
  - Activity levels and steps
  - Sleep patterns
  - Medication adherence
  - Calorie and carbohydrate tracking
- **Interactive Modals**: Detailed views for each health metric and report
- **3D Background**: Immersive DNA helix animation using Spline
- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile devices

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/floracare-dashboard.git
   cd floracare-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the application

### Building for Production

To create a production build:

```bash
npm run build
# or
yarn build
```

The built files will be in the `dist` directory.

### Preview Production Build

To preview the production build locally:

```bash
npm run preview
# or
yarn preview
```

## 📁 Project Structure

```
floracare-dashboard/
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx           # Navigation sidebar
│   │   ├── TopBar.jsx            # Search and user profile
│   │   ├── PatientCard.jsx       # Patient information card
│   │   ├── VitalSigns.jsx        # Vital signs grid
│   │   ├── HealthReports.jsx     # Health reports list
│   │   ├── MedicalHistory.jsx    # Medical history list
│   │   ├── UpcomingTests.jsx     # Upcoming tests list
│   │   ├── HealthStatistics.jsx  # Charts and statistics
│   │   └── Modal.jsx             # Reusable modal component
│   ├── styles/
│   │   └── index.css             # Global styles and CSS variables
│   ├── App.jsx                   # Main application component
│   └── main.jsx                  # Application entry point
├── index.html                    # HTML template
├── package.json                  # Project dependencies
├── vite.config.js               # Vite configuration
└── README.md                     # Project documentation
```

## 🎨 Component Overview

### Core Components

#### `App.jsx`
The main application component that manages global state and modal interactions.

#### `Sidebar.jsx`
Navigation menu with the following sections:
- Dashboard
- Overview
- Appointments
- Health Reports
- Medical History
- Upcoming Tests
- Doctor Notes
- About Us
- Contact

#### `TopBar.jsx`
Top navigation bar featuring:
- Search functionality
- Notification bell
- User profile information

#### `VitalSigns.jsx`
Displays four vital health metrics in card format with click-to-expand functionality.

#### `Modal.jsx`
Reusable modal component that displays detailed information based on the selected item type.

## 🎯 Key Features Explained

### Modal System
The application uses a centralized modal system that can display different types of content:
- Vital sign details with historical trends
- Health report information
- Medical history details
- Test appointment information
- Dashboard overview
- About and contact information

### Data Flow
1. User clicks on an item (vital sign, report, test, etc.)
2. The parent component calls `openModal()` with the item type and data
3. The Modal component receives the type and data as props
4. The modal renders the appropriate content based on the type
5. User can close the modal by clicking the close button or outside the modal

## 🎨 Styling

The application uses CSS custom properties (CSS variables) for consistent theming:

```css
--primary: #0891b2       /* Primary brand color */
--success: #10b981       /* Success/positive indicators */
--warning: #f59e0b       /* Warning indicators */
--danger: #ef4444        /* Error/critical indicators */
--bg-main: #f8fafc       /* Main background */
--bg-card: #ffffff       /* Card background */
```

## 📱 Responsive Design

The dashboard is fully responsive with breakpoints at:
- Desktop: 1200px and above
- Tablet: 768px - 1199px
- Mobile: Below 768px

Key responsive features:
- Sidebar collapses on mobile devices
- Vital signs grid adjusts from 4 columns to 2 to 1
- Content grid stacks vertically on smaller screens
- Touch-friendly interface elements

## 🔧 Customization

### Adding New Vital Signs

To add a new vital sign, update the `vitals` array in `VitalSigns.jsx`:

```javascript
{
  name: 'Temperature',
  value: '98.6',
  unit: '°F',
  icon: '🌡️',
  iconClass: 'temperature',
  status: 'Normal',
}
```

### Adding New Navigation Items

Update the `navItems` array in `Sidebar.jsx`:

```javascript
{ icon: '📋', label: 'New Section' }
```

### Customizing Colors

Modify the CSS variables in `src/styles/index.css`:

```css
:root {
  --primary: #your-color;
  --success: #your-color;
  /* etc. */
}
```

## 🌐 API Integration

This is a frontend-only application with mock data. To integrate with a real backend:

1. Create an API service file (e.g., `src/services/api.js`)
2. Replace mock data with API calls
3. Add state management (Context API, Redux, etc.)
4. Implement authentication
5. Add error handling and loading states

Example API service:

```javascript
// src/services/api.js
export const fetchVitalSigns = async (patientId) => {
  const response = await fetch(`/api/patients/${patientId}/vitals`)
  return response.json()
}
```

## 🧪 Testing

To add testing to the project:

```bash
npm install --save-dev vitest @testing-library/react @testing-library/jest-dom
```

Create test files alongside components:
```
VitalSigns.test.jsx
Modal.test.jsx
```

## 🚢 Deployment

### Deploying to Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

### Deploying to Netlify

1. Build the project: `npm run build`
2. Drag and drop the `dist` folder to Netlify

### Deploying to GitHub Pages

1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json:
   ```json
   "homepage": "https://yourusername.github.io/floracare-dashboard",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```
3. Run: `npm run deploy`

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Authors

- **Your Name** - Initial work

## 🙏 Acknowledgments

- Spline for the 3D DNA helix background
- Inter font family by Rasmus Andersson
- Icons: Emoji icons used throughout the interface
- Design inspiration from modern healthcare dashboards

## 📧 Contact

For questions or support, please contact:
- Email: info@floracare.com
- Website: https://floracare.com

## 🐛 Known Issues

- The 3D background may impact performance on older devices
- Modal scrolling behavior may vary across browsers

## 🗺️ Roadmap

- [ ] Add user authentication
- [ ] Implement real-time data updates
- [ ] Add data export functionality
- [ ] Integrate with calendar for appointments
- [ ] Add multi-language support
- [ ] Implement dark mode
- [ ] Add print functionality for reports
- [ ] Mobile app version

## 💡 Tips

- Use the search bar to quickly find patients
- Click on any vital sign for detailed historical data
- All modals can be closed by clicking outside them
- The dashboard is designed to work offline once loaded

---

**Built with ❤️ using React and Vite**
