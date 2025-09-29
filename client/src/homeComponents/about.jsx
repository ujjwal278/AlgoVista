import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import { Box, CardActionArea } from '@mui/material';

export default function About() {
  return (
    <Box sx={{ textAlign: 'center' }}>
      <h2 className='aboutusheading'>ABOUT US</h2>
      <Box
        sx={{
          alignItems: 'center',
          display: 'inline-flex',
          flexDirection: 'row',
          flexWrap: 'wrap',
          alignContent: 'center',
          justifyContent: 'center',
          width: '100%',
        }}
      >
        <Card sx={{ maxWidth: 345, m: 2 }}>
          <CardActionArea>
            <CardMedia
              component="img"
              height="180"
              image="developer.jpg"  // Update with your image path if any
              alt="Ujjwal_Chauhan"
            />
            <CardContent>
              <Typography gutterBottom variant="h5" component="div">
                UJJWAL CHAUHAN
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Computer Science Engineering <br />
                <em>Email : </em>ujjawalchauhan2003@gmail.com <br />
                <em>Address : </em>Firozabad, Uttar Pradesh, India <br />
              </Typography>
            </CardContent>
          </CardActionArea>
        </Card>
      </Box>
    </Box>
  );
}
