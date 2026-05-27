import Box from '@mui/material/Box';
import Navbar from './components/Navbar';
import Gallery from './components/Gallery';
import Content from './components/Content';
import Footer from './components/Footer';

function App() {
  return (
    <Box sx={{ bgcolor: '#f5f7fa', minHeight: '100vh' }}>
      <Navbar active="1" />
      <Gallery />
      <Content />
      <Footer />
    </Box>
  );
}

export default App;
