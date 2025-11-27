import React from 'react';
import {View, Text, FlatList, StyleSheet, TouchableOpacity, SectionList, Image, Button, Alert} from 'react-native';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import { datasource } from './Data.js';

const styles = StyleSheet.create({
    opacityStyle: {
        borderWidth: 1,

    },
    textStyle: {
        fontSize: 20,
        margin: 10,
        textAlign: 'left',
        fontWeight: 'bold',
    },
    headerText: {
        marginTop: 10,
        fontSize: 25,
        padding: 5,
        textAlign: 'center',
        fontWeight: 'bold',
        borderWidth: 1,
    },
    imageDisplay: {
        width: '200',
        height: '300',
    },
    cardStyle: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        margin: 10,
    },
});


const Home = ({navigation}) => {
    const renderItem = ({item, index, section}) => {
        let url = 'https://dz3we2x72f7ol.cloudfront.net/expansions/151/en-us/SV3pt5_EN_' + item.num + '.png'

        return (
            <TouchableOpacity style={[styles.opacityStyle, {backgroundColor: 'lightgrey'}]}
                              onPress={() =>
                              {
                                  navigation.navigate("Edit", {
                                      index: index, type: section.title, name: item.name, num: item.num,})
                              }
                              }

            >
                <View style={styles.cardStyle}>
                    <Text style={styles.textStyle}>{item.name}</Text>
                    <Image source={{uri: url}} style={styles.imageDisplay} />
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <View style={{marginTop: 30, marginBottom: 50}}>
            <View style={{marginLeft: 10, margin: 10}} >
                <Button title='ADD POKEMON'
                        onPress={() => navigation.navigate('Add')}
                />
            </View>

            <SectionList
                contentContainerStyle={{padding:10}}
                sections={datasource}
                renderItem={renderItem}
                renderSectionHeader={ ( {section: {title, icon, color, bgcolor}}) => (
                    <Text style={ [styles.headerText, {color: color, backgroundColor: bgcolor} ] }>
                        <FontAwesome6 name={icon} size={20} color={color} />
                        {title}
                    </Text>
                )}
            />

        </View>
    );
};

export default Home;


