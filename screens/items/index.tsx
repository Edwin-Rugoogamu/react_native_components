import {
  Avatar,
  AvatarFallbackText,
  AvatarImage,
} from '@/components/ui/avatar';
import { Button, ButtonText } from '@/components/ui/button';
import { Grid, GridItem } from '@/components/ui/grid';
import { HStack } from '@/components/ui/hstack';
import { BellIcon, Icon, SearchIcon } from '@/components/ui/icon';
import { Input, InputField, InputIcon, InputSlot } from '@/components/ui/input';
import { VStack } from '@/components/ui/vstack';
import { Image } from 'expo-image';
import React from 'react';
import {
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Sidebar from '../sidebar';

const items = () => {
  const [showDrawer, setShowDrawer] = React.useState(false);
  return (
    <View style={styles.container}>
      <SafeAreaView edges={['top']} />
      <ScrollView>
        <View>
          {/* Header */}
          <View style={styles.innerContainer}>
            <Grid
              className="gap-y-2 gap-x-4"
              _extra={{
                className: 'grid-cols-14',
              }}
            >
              <GridItem
                _extra={{
                  className: 'col-span-1',
                }}
              >
                <Text className="text-sm">
                  <Sidebar />
                </Text>
              </GridItem>
              <GridItem
                _extra={{
                  className: 'col-span-12',
                }}
              >
                <Image
                  source={require('../../assets/images/LogoMakr-5orvgx.png')}
                  style={{ width: 80, height: 35 }}
                />
              </GridItem>
              <GridItem
                _extra={{
                  className: 'col-span-1',
                }}
                style={{ flexDirection: 'row', justifyContent: 'flex-end' }}
              >
                <Icon as={BellIcon} size="xl" color="white" />
              </GridItem>
              <GridItem
                _extra={{
                  className: 'col-span-14',
                }}
              >
                <Input style={styles.input}>
                  <InputSlot className="pl-3">
                    <InputIcon as={SearchIcon} />
                  </InputSlot>
                  <InputField placeholder="Search Entire Store Here" />
                </Input>
              </GridItem>
            </Grid>
          </View>
          {/* Advert Section */}
          <ImageBackground
            style={styles.advert}
            source={{
              uri: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
            }}
            resizeMode="cover"
          ></ImageBackground>
          {/* Body */}
          <View style={styles.body}>
            {/* Body Section 1 */}
            <View style={styles.body1}>
              <Text style={styles.heading}>Shop By Category</Text>
              <View style={styles.underline} />
            </View>
            {/* Body Section 2 */}

            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <HStack space="md" style={styles.body2}>
                <VStack>
                  <Avatar size="xl" style={styles.avatar}>
                    <AvatarFallbackText>Amu Bella</AvatarFallbackText>
                    <AvatarImage
                      source={require('../../assets/images/Untitled.png')}
                    />
                  </Avatar>
                  <Text style={styles.subtitle}>Pie</Text>
                </VStack>
                <VStack>
                  <Avatar size="xl" style={styles.avatar}>
                    <AvatarFallbackText>Marie M</AvatarFallbackText>
                    <AvatarImage
                      source={require('../../assets/images/fries.png')}
                    />
                  </Avatar>
                  <Text style={styles.subtitle}>Whole meal</Text>
                </VStack>
                <VStack>
                  <Avatar size="xl" style={styles.avatar}>
                    <AvatarFallbackText>Edwin R</AvatarFallbackText>
                    <AvatarImage
                      source={require('../../assets/images/sandwitch.png')}
                    />
                  </Avatar>
                  <Text style={styles.subtitle}>Burgers</Text>
                </VStack>
                <VStack>
                  <Avatar size="xl" style={styles.avatar}>
                    <AvatarFallbackText>John Doe</AvatarFallbackText>
                    <AvatarImage
                      source={require('../../assets/images/cake.png')}
                    />
                  </Avatar>
                  <Text style={styles.subtitle}>Desert</Text>
                </VStack>
                <VStack>
                  <Avatar size="xl" style={styles.avatar}>
                    <AvatarFallbackText>John Doe</AvatarFallbackText>
                    <AvatarImage
                      source={require('../../assets/images/breadtoast.png')}
                    />
                  </Avatar>
                  <Text style={styles.subtitle}>Wheat</Text>
                </VStack>
                <VStack>
                  <Avatar size="xl" style={styles.avatar}>
                    <AvatarFallbackText>John Doe</AvatarFallbackText>
                    <AvatarImage
                      source={require('../../assets/images/pancakes.png')}
                    />
                  </Avatar>
                  <Text style={styles.subtitle}>Pancakes</Text>
                </VStack>
              </HStack>
            </ScrollView>
            {/* Body Section 3 */}
            <View style={styles.body3}>
              <Button style={styles.button}>
                <ButtonText>Click me</ButtonText>
              </Button>
            </View>
          </View>
          <View style={styles.body5}>
            <View style={styles.grid}>
              <Grid
                className="gap-2"
                _extra={{
                  className: 'grid-cols-6',
                }}
                style={{ marginRight: 20 }}
              >
                <GridItem
                  className="bg-background-50"
                  _extra={{
                    className: 'col-span-6',
                  }}
                  style={{
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginTop: 10,
                    marginBottom: 10,
                  }}
                >
                  <Text className="text-sm" style={styles.heading}>
                    New Products
                  </Text>
                  <View style={styles.underline} />
                </GridItem>

                <GridItem
                  className="bg-background-50"
                  _extra={{
                    className: 'col-span-2',
                  }}
                >
                  <Image
                    source={require('../../assets/images/chickenburger.png')}
                    style={{ width: '100%', height: 150 }}
                  />
                  <Text style={styles.subtitle}>Chicken Burger</Text>
                  <Text style={styles.subtitle}>$11.00</Text>
                </GridItem>
                <GridItem
                  className="bg-background-50"
                  _extra={{
                    className: 'col-span-2',
                  }}
                >
                  <Image
                    source={require('../../assets/images/meatburger.png')}
                    style={{ width: '100%', height: 150 }}
                  />
                  <Text style={styles.subtitle}>Meat Burger</Text>
                  <Text style={styles.subtitle}>$12.00</Text>
                </GridItem>
                <GridItem
                  className="bg-background-50"
                  _extra={{
                    className: 'col-span-2',
                  }}
                >
                  <Image
                    source={require('../../assets/images/normalburger.png')}
                    style={{ width: '100%', height: 150 }}
                  />
                  <Text style={styles.subtitle}>Beef Burger</Text>
                  <Text style={styles.subtitle}>$10.00</Text>
                </GridItem>
                <GridItem
                  className="bg-background-50"
                  _extra={{
                    className: 'col-span-2',
                  }}
                >
                  <Image
                    source={require('../../assets/images/chickenwrap.png')}
                    style={{ width: '100%', height: 150 }}
                  />
                  <Text style={styles.subtitle}>Chicken Wrap</Text>
                  <Text style={styles.subtitle}>$11.00</Text>
                </GridItem>
                <GridItem
                  className="bg-background-50"
                  _extra={{
                    className: 'col-span-2',
                  }}
                >
                  <Image
                    source={require('../../assets/images/parkwrap.png')}
                    style={{ width: '100%', height: 150 }}
                  />
                  <Text style={styles.subtitle}>Pork Wrap</Text>
                  <Text style={styles.subtitle}>$12.00</Text>
                </GridItem>
                <GridItem
                  className="bg-background-50"
                  _extra={{
                    className: 'col-span-2',
                  }}
                >
                  <Image
                    source={require('../../assets/images/vegetablewrap.png')}
                    style={{ width: '100%', height: 150 }}
                  />
                  <Text style={styles.subtitle}>Vegetable Wrap</Text>
                  <Text style={styles.subtitle}>$10.00</Text>
                </GridItem>
              </Grid>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default items;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#0c8676ff',
    height: '100%',
  },
  innerContainer: {
    marginTop: 10,
    marginBottom: 10,
    marginLeft: 20,
    marginRight: 20,
  },

  body: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
  },
  body1: {
    marginBottom: 10,
    marginTop: 20,
    color: 'black',
    fontSize: 18,
    fontWeight: '600',
    alignItems: 'center',
  },
  body2: {
    margin: 20,
  },
  body3: {
    paddingBottom: 20,
  },
  button: {
    backgroundColor: '#0c8676ff', // padding: 10,
    borderRadius: 20,
  },
  advert: {
    height: 200,
    // margin: 10,
    // borderRadius: 10,
    // overflow: 'hidden',
  },
  logo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  input: {
    backgroundColor: '#e3e3e3',
    paddingLeft: 10,
    marginTop: 10,
    paddingRight: 10,
  },
  body5: {
    marginTop: 1,
    backgroundColor: 'white',
    paddingBottom: 20,
  },
  grid: {
    marginLeft: 20,
    marginRight: 20,
  },
  avatar: {
    backgroundColor: '#aad1bbff',
    // paddingTop: 30,
  },
  subtitle: {
    bottom: 0,
    color: 'black',
    width: '100%',
    textAlign: 'center',
    fontWeight: '500',
  },
  heading: {
    fontSize: 15,
    fontWeight: '600',
    color: 'black',
  },
  underline: {
    width: 40, // make it short
    height: 2, // thickness
    backgroundColor: '#0c8676ff',
    marginTop: 4, // small spacing
    borderRadius: 5,
  },
});
