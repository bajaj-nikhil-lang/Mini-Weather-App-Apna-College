import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';
import UmbrellaIcon from '@mui/icons-material/Umbrella';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';

export default function InfoBox({ info }) {
    const INIT_URL1 = "https://images.unsplash.com/photo-1762179396527-e3ec983ad8b0?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const INIT_URL = "https://images.unsplash.com/photo-1650980331974-b6268d3be45f?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y2xlYXIlMjBza3klMjB3ZWF0aGVyfGVufDB8fDB8fHww";

    const HOT_URL = "https://images.unsplash.com/photo-1561473880-3b8b12de0a71?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aG90JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D";

    const COLD_URL = "https://images.unsplash.com/photo-1643230353473-8b4e8b60d28f?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Y29sZCUyMHdlYXRoZXIlMjBjaXR5JTIwcmljaHxlbnwwfHwwfHx8MA%3D%3D";

    const RAIN_URL = "https://images.unsplash.com/photo-1661498430090-2be2cc7ac358?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHJhaW55JTIwc2Vhc29uJTIwY2l0eSUyMHJpY2h8ZW58MHx8MHx8fDA%3D";

    // let info = {
    //     city: "Vadodara",
    //     feelsLike: 31.57,
    //     humidity: 11,
    //     temp: 34.11,
    //     tempMax: 34.11,
    //     tempMin: 34.11,
    //     weather: "clear sky",
    // };

    return (
        <div className="InfoBox">
            <div className='cardContainer'>
                <Card sx={{ maxWidth: 345 }}>
                    <CardMedia
                        sx={{ height: 140 }}
                        // image={INIT_URL}
                        image={
                            info.humidity > 80 
                                ? RAIN_URL 
                                : (info.temp > 15 
                                    ? HOT_URL 
                                    : COLD_URL
                                )
                            }
                        title="green iguana"
                    />
                    <CardContent>
                        <Typography gutterBottom variant="h5" component="div">
                            {info.city}
                            &nbsp; 
                            {
                            info.humidity > 80 
                                ? <ThunderstormIcon /> 
                                : (info.temp > 15 
                                    ? <SunnyIcon /> 
                                    : <AcUnitIcon />
                                )
                            }
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
                            <p>Temperature = {info.temp}&deg; C</p>
                            <p>Humidity = {info.humidity}</p>
                            <p>Min Temp = {info.tempMin}&deg; C</p>
                            <p>Max Temp = {info.tempMax}&deg; C</p>
                            <p>The weather can be described as <b><i>{info.weather}</i></b> and feels like {info.feelsLike}&deg; C</p>
                        </Typography>
                    </CardContent>
                    {/* <CardActions>
                        <Button size="small">Share</Button>
                        <Button size="small">Learn More</Button>
                    </CardActions> */}
                </Card>
            </div>
        </div>
    )
}