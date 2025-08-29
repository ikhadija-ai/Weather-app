import {
  Text,
  Container,
  Button,
  Input,
  Flex,
  Card,
  Image,
  Loader,
  Paper,
  Box,
  Divider,
  SimpleGrid,
  CardSection,
  Grid,
} from "@mantine/core";
import { useState } from "react";
import { IconTemperature, IconCloud, IconSun } from "@tabler/icons-react";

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
        console.log(data);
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
      <Card shadow="md" radius="md" mb="md">
        <Card.Section bg="black" h="70" p="8">
          <Flex direction="row" justify="center" gap="5">
            <IconSun size="55" color="orange"></IconSun>
            <Text c="white" fz="h1" fw="700">
              Weather App
            </Text>
          </Flex>
        </Card.Section>
      </Card>

      <Card bg="gray.1" shadow="none">
        <Grid>
          <Grid.Col span="1"></Grid.Col>

          <Grid.Col span="7">
            <Card radius="md" shadow="lg" mb="20">
              <CardSection pt="8" pl="20" h="50">
                <Text fz="20" fw="700" c="black">
                  Pakistan
                </Text>
              </CardSection>
              <Card.Section>
                {loader ? (
                  <Loader></Loader>
                ) : (
                  <Image height={300} fit="cover" src={images[currindex]} />
                )}
              </Card.Section>
            </Card>

            <Card radius="md" shadow="lg" mb="20">
              <Card.Section pt={15} pb={15}>
                <Flex direction="row" gap="md" justify="center">
                  <Input
                    radius="md"
                    variant="filled"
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
            </Card>

            <Card radius="md" shadow="lg" mb="20">
              <Card.Section mt="20" mb="20">
                <Container size={650}>
                  {weather?.data?.length > 0 ? (
                    <>
                      <Text fz="xl" fw="700" pt="15" mb={8}>
                        City: {weather.data[0].city_name}
                      </Text>

                      <Text c="black" fz="xl" fw="700" ta="center" mb={20}>
                        Feels Like: {weather.data[0].app_temp}°C
                      </Text>

                      <SimpleGrid cols={2}>
                        <Flex direction="row" align="center">
                          <IconTemperature size="25"></IconTemperature>
                          <Text fz="lg" fw="700">
                            Temperature: {weather.data[0].temp}°C
                          </Text>
                        </Flex>

                        <Flex direction="row" align="center">
                          <IconCloud size="25"></IconCloud>
                          <Text fz="xl" fw="700">
                            Weather: {weather.data[0].weather.description}
                          </Text>
                        </Flex>
                      </SimpleGrid>

                      <Divider size="md" mt={20} mb={20}></Divider>

                      <SimpleGrid cols={2} spacing="xl">
                        <Text fz="xl" fw="350">
                          Clouds: {weather.data[0].clouds}%
                        </Text>

                        <Text fz="xl" fw="350">
                          Vis: {weather.data[0].vis} km
                        </Text>

                        <Text fz="xl" fw="350">
                          Humidity: {weather.data[0].rh}%
                        </Text>
                        <Text fz="xl" fw="350">
                          Sunrise: {weather.data[0].sunrise}
                        </Text>
                        <Text fz="xl" fw="350">
                          Sunset: {weather.data[0].sunset}
                        </Text>
                        <Text fz="xl" fw="350">
                          Latitude: {weather.data[0].lat}°
                        </Text>
                        <Text fz="xl" fw="350">
                          Longitude: {weather.data[0].lon}°
                        </Text>
                        <Text fz="xl" fw="350">
                          Air Quality Index: {weather.data[0].aqi}
                        </Text>
                        <Text fz="xl" fw="350">
                          country code: {weather.data[0].country_code}
                        </Text>
                        <Text fz="xl" fw="350">
                          Date_Time: {weather.data[0].datetime}
                        </Text>
                        <Text fz="xl" fw="350">
                          Direct normal solar irradiance: {weather.data[0].dni}{" "}
                          (W/m^2)
                        </Text>
                        <Text fz="xl" fw="350">
                          Diffuse horizontal solar irradiance:{" "}
                          {weather.data[0].dhi} (W/m^2)
                        </Text>
                        <Text fz="xl" fw="350">
                          Solar elevation angle: {weather.data[0].elev_angle}°
                        </Text>
                        <Text fz="xl" fw="350">
                          Global horizontal solar irradiance:{" "}
                          {weather.data[0].ghi} (W/m^2)
                        </Text>
                        <Text fz="xl" fw="350">
                          Wind Gust Speed: {weather.data[0].gust} (m/s)
                        </Text>
                        <Text fz="xl" fw="350">
                          Solar hour angle: {weather.data[0].h_angle}°
                        </Text>
                        <Text fz="xl" fw="350">
                          Part of the Day: {weather.data[0].pod}
                        </Text>
                        <Text fz="xl" fw="350">
                          Last Observation Time: {weather.data[0].ob_time}
                        </Text>
                        <Text fz="xl" fw="350">
                          Pressure: {weather.data[0].pres} mb
                        </Text>
                        <Text fz="xl" fw="350">
                          DewPoint: {weather.data[0].dewpt}°
                        </Text>
                        <Text fz="xl" fw="350">
                          Liquid equivalent precipitation rate:{" "}
                          {weather.data[0].precip} mm/hr
                        </Text>
                        <Text fz="xl" fw="350">
                          Sea level pressure: {weather.data[0].slp} mb
                        </Text>
                        <Text fz="xl" fw="350">
                          Estimated Solar Radiation: {weather.data[0].solar_rad}
                          °
                        </Text>

                        <Text fz="lg" fw="350">
                          Nearest reporting station ID:{" "}
                          {weather.data[0].station}
                        </Text>
                        <Text fz="lg" fw="350">
                          StateCode: {weather.data[0].state_code}
                        </Text>
                        <Text fz="lg" fw="350">
                          Local IANA Timezone: {weather.data[0].timezone}
                        </Text>
                        <Text fz="lg" fw="350">
                          UV Index: {weather.data[0].uv}
                        </Text>
                        <Text fz="lg" fw="350">
                          Last observation time: {weather.data[0].ts}
                        </Text>
                        <Text fz="lg" fw="350">
                          Wind Speed: {weather.data[0].wind_spd} (m/s)
                        </Text>
                        <Text fz="lg" fw="350">
                          Wind Direction: {weather.data[0].wind_dir}°
                        </Text>
                        <Text fz="lg" fw="350">
                          Abbreviated wind direction:{" "}
                          {weather.data[0].wind_cdir} (m/s)
                        </Text>
                      </SimpleGrid>
                    </>
                  ) : (
                    <Text fz={25} ta="center">
                      Enter a city to get weather
                    </Text>
                  )}
                </Container>
              </Card.Section>
            </Card>
          </Grid.Col>

          <Grid.Col span="3">
            <Card radius="md" shadow="lg" mt="50" h="250">
              <Text>Advertisement</Text>

              <Image src="https://www.parkhighstanmore.org.uk/_site/data/images/news/171/main-202506171320Hot%20Weather%20Safety%20Tipssq.jpg" />
            </Card>

            <Card radius="md" shadow="lg" mt="50" h="250">
              <Image src="https://pbs.twimg.com/media/GvvbsBTWcAAa6fk.jpg:large" />
              <Text ta="center">Severe Risk</Text>
            </Card>
          </Grid.Col>
          <Grid.Col span="1"></Grid.Col>
        </Grid>
      </Card>
    </>
  );
}

export default App;
