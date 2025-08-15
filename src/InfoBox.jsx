import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import "./InfoBox.css";

export default function InfoBox({ infoList }) {
  const INIT_URL = "https://images.unsplash.com/photo-1722858343990-1604f540c15d?w=1000&auto=format&fit=crop&q=60";
  const HOT_URL = "https://images.unsplash.com/photo-1504370805625-d32c54b16100?w=1000&auto=format&fit=crop&q=60";
  const COLD_URL = "https://images.unsplash.com/photo-1564314968303-86c5df2b9a4c?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Y29sZCUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D";
  const RAIN_URL = "https://media.istockphoto.com/id/498063665/photo/rainy-landscape.jpg?s=612x612&w=is&k=20&c=sEtg3kiGcREzfi0k_FWwv81Edp9sEs18NtNPJltDLBY=";
  const getImageUrl = (info) => {
    if (info.temp <= 15) return COLD_URL;
    else if (info.humidity >= 80) return RAIN_URL;
    
    else if (info.temp > 15) return HOT_URL;
    else
    return INIT_URL;
  };

  const getWeatherIcon = (info) => {
     if (info.temp <= 15) 
      return <AcUnitIcon />;
    else if (info.humidity >= 80)
       return <ThunderstormIcon />;
   else 
    return <SunnyIcon />;
  };

  return (
    <div
      className="InfoBox"
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "20px",
        padding: "20px",
        boxSizing: "border-box",
       
        maxHeight: "calc(100vh - 150px)"
      }}
    >
      {infoList.map((info, index) => (
        <Card
          key={index}
          sx={{
            width: 250,
            height: 350, // fixed height for all cards
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)"
          }}
        >
          <CardMedia
            sx={{ height: 140 }}
            image={getImageUrl(info)}
            title={info.city || "Weather"}
          />
          <CardContent sx={{ flexGrow: 1 }}>
            <Typography gutterBottom variant="h6" component="div" sx={{ fontSize: "1rem" }}>
              {new Date(info.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} {getWeatherIcon(info)}
            </Typography>
            <Typography variant="body2" color="text.secondary" component="span" sx={{ fontSize: "0.9rem" }}>
              <p>Temperature: {info.temp}°C</p>
              <p>Humidity: {info.humidity}</p>
              <p>Min Temp: {info.tempMin}</p>
              <p>Max Temp: {info.tempMax}</p>
              <p>{info.weather}, feels like {info.feelsLike}°C</p>
            </Typography>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
