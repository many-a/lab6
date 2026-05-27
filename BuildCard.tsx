import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';

interface Building {
  img: string;
  title: string;
  description: string[];
}

interface ComponentProps {
  building: Building;
  index: number;
}

const StyledTypography = styled(Typography)(({ theme }) => ({
  color: theme.palette.text.secondary,
  textAlign: 'justify',
  marginBottom: theme.spacing(1.5),
}));

function BuildCard({ building, index }: ComponentProps) {
  const imageFirst = index % 2 === 0;

  return (
    <Card sx={{ display: 'flex', flexDirection: { xs: 'column', sm: imageFirst ? 'row' : 'row-reverse' }, height: '100%' }}>
      <CardMedia
        component="img"
        alt={building.title}
        image={building.img}
        sx={{ width: { xs: '100%', sm: 220 }, objectFit: 'cover' }}
      />
      <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
        <CardContent>
          <Typography gutterBottom variant="h5">
            {building.title}
          </Typography>
          {building.description.map((item, ind) => (
            <StyledTypography key={ind} variant="body2">
              {item}
            </StyledTypography>
          ))}
        </CardContent>
        <CardActions sx={{ justifyContent: imageFirst ? 'flex-end' : 'flex-start', mt: 'auto' }}>
          <Button size="small">Подробнее</Button>
        </CardActions>
      </Box>
    </Card>
  );
}

export default BuildCard;
