import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

function Footer() {
  return (
    <Box component="footer" sx={{ borderTop: '1px solid', borderColor: 'divider', py: 3, mt: 4 }}>
      <Container maxWidth="xl">
        <Typography variant="body2" color="text.secondary" align="center">
          Лабораторная работа по TypeScript + React + MUI
        </Typography>
      </Container>
    </Box>
  );
}

export default Footer;
