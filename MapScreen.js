
import React from 'react';
import {
  View,
  StyleSheet,
  Text,
  ActivityIndicator,
} from 'react-native';

import MapView, {
  Marker,
  PROVIDER_GOOGLE,
  Polyline,
} from 'react-native-maps';

export default function MapScreen({
  pickup,
  destination,
  pickupCoords,
  destinationCoords,
}) {
  const defaultLocation = {
    latitude: -26.2041,
    longitude: 28.0473,
  };

  const pickupLocation = pickupCoords || defaultLocation;

  const destinationLocation = destinationCoords || null;

  const coordinates = destinationLocation
    ? [pickupLocation, destinationLocation]
    : [pickupLocation];

  return (
    <View style={styles.container}>

      <MapView
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        initialRegion={{
          latitude: pickupLocation.latitude,
          longitude: pickupLocation.longitude,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
        showsUserLocation={true}
        showsMyLocationButton={true}
        showsCompass={true}
        followsUserLocation={false}
        loadingEnabled={true}
      >

        <Marker
          coordinate={pickupLocation}
          title="Pickup Location"
          description={pickup || 'Passenger pickup'}
          pinColor="green"
        />

        {destinationLocation && (
          <Marker
            coordinate={destinationLocation}
            title="Destination"
            description={destination || 'Ride destination'}
            pinColor="red"
          />
        )}

        {destinationLocation && (
          <Polyline
            coordinates={coordinates}
            strokeColor="#1976D2"
            strokeWidth={4}
          />
        )}

      </MapView>

      <View style={styles.info}>
        <Text style={styles.heading}>
          Kyle's Taxis
        </Text>

        <Text style={styles.subtitle}>
          Passenger Live Map
        </Text>

        <Text style={styles.location}>
          Pickup: {pickup || 'Waiting for pickup'}
        </Text>

        <Text style={styles.location}>
          Destination: {destination || 'Waiting for destination'}
        </Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  map: {
    flex: 1,
  },

  info: {
    position: 'absolute',
    top: 45,
    left: 15,
    right: 15,
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    elevation: 5,
  },

  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111',
  },

  subtitle: {
    fontSize: 13,
    color: '#666',
    marginBottom: 8,
  },

  location: {
    fontSize: 13,
    marginTop: 5,
    color: '#333',
  },
});
