import {
  Text,
  Container,
  Button,
  Input,
  Flex,
  Card,
  Image,
  Loader,
} from "@mantine/core";
import { useState } from "react";

function App() {
  const [city_name, setcity] = useState("");
  const [weather, setweather] = useState(null);
  const [currindex, setindex] = useState(0);
  const [loader, setloader] = useState(false);

  const images = [
    "https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?_gl=1*1uupf8a*_ga*MTc4NzE4MzczNC4xNzU2MjgwMTU5*_ga_8JE65Q40S6*czE3NTYyODAxNTkkbzEkZzEkdDE3NTYyODAxNzAkajQ5JGwwJGgw",
    "https://images.unsplash.com/photo-1592210454359-9043f067919b?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.pexels.com/photos/1162251/pexels-photo-1162251.jpeg?_gl=1*fwbhjd*_ga*MTc4NzE4MzczNC4xNzU2MjgwMTU5*_ga_8JE65Q40S6*czE3NTYyODAxNTkkbzEkZzEkdDE3NTYyODA0NTIkajU4JGwwJGgw",
    "https://images.unsplash.com/photo-1561470508-fd4df1ed90b2?q=80&w=1176&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1601134467661-3d775b999c8b?q=80&w=1075&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  ];

  const imageindex = () => {
    setindex((prev) => (prev + 1) % images.length);
  };

  const getweather = async (params) => {
    if (city_name) {
      setloader(true);
      try {
        const res = await fetch(
          `https://api.weatherbit.io/v2.0/current?city=${city_name}&key=586c7f40f7454ee89f9e76aad284f905`
        );

        const data = await res.json();
        setweather(data);
      } catch (error) {
        console.log("Error fetching weather:", error);
        setweather(null); // safe fallback
      } finally {
        setloader(false);
      }
    }
  };

  return (
    <>
      <Card shadow="md" radius="md" withBorder>
        <Flex direction="column" align="center">
          <Card.Section>
            {loader ? (
              <Loader></Loader>
            ) : (
              <Image
                height={250}
                w="auto"
                fit="contain"
                src={images[currindex]}
              />
            )}
          </Card.Section>
          <Card.Section>
            <Text c="blue" fz="h1" fw="700">
              Weather App
            </Text>
          </Card.Section>
          <Card.Section mt="5">
            <Flex direction="row" gap="md">
              <Input
                radius="md"
                placeholder="Enter city name"
                onChange={(e) => setcity(e.currentTarget.value)}
              ></Input>
              <Button
                onClick={() => {
                  getweather();
                  imageindex();
                }}
                variant="light"
                radius="md"
              >
                <h3>Enter</h3>
              </Button>
            </Flex>
          </Card.Section>

          <Card.Section mt="20" mb="20">
            <Container bg="#87CEFA" size={300}>
              {weather?.data?.length > 0 ? (
                <>
                  <Text c="white" fz="xl" fw="350">
                    City: {weather.data[0].city_name}
                  </Text>
                  <Text c="black" fz="lg" fw="700">
                    Temperature: {weather.data[0].app_temp}°C
                  </Text>
                  <Text c="white" fz="xl" fw="350">
                    Weather: {weather.data[0].weather.description}
                  </Text>
                  <Text c="white" fz="xl" fw="350">
                    Clouds: {weather.data[0].clouds}%
                  </Text>
                  <Text c="white" fz="xl" fw="350">
                    Visisbility: {weather.data[0].vis} km
                  </Text>
                  <Text c="white" fz="xl" fw="350">
                    Humidity: {weather.data[0].rh}%
                  </Text>
                  <Text c="white" fz="xl" fw="350">
                    Sunrise: {weather.data[0].sunrise}
                  </Text>
                  <Text c="white" fz="xl" fw="350">
                    Sunset: {weather.data[0].sunset}
                  </Text>
                </>
              ) : (
                <Text c="white" ta="center">
                  Enter a city to get weather
                </Text>
              )}
            </Container>
          </Card.Section>
        </Flex>
      </Card>
    </>
  );
}

export default App;
