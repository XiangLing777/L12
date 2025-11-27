import React, {useState} from 'react';
import {View, Text, TextInput, Button, Alert} from 'react-native';
import {datasource} from './Data';

const Edit = ( {navigation, route}) => {
    const [name, setName] = useState(route.params.name);
    const [num, setNum] = useState(route.params.num);

    return (
        <View>
            <Text></Text>
            <Text></Text>
            <Text>Name:</Text>
            <TextInput value={name}
                       onChangeText={ (text) => setName(text)}></TextInput>
            <Text>Num:</Text>
            <TextInput value={num}
                       onChangeText={ (text) => setNum(text)}></TextInput>

            <View style={{flexDirection: 'row'}}>
                <View style={{flex: 1, margin: 10}}>
                    <Button title='SAVE'
                            onPress={() => {
                                let indexnum = 1;
                                if (route.params.type == "Electric") {
                                    indexnum = 0;
                                }
                                datasource[indexnum].data[route.params.index].name = name;
                                datasource[indexnum].data[route.params.index].num = num;
                                navigation.navigate("Home");
                            }
                            }
                    />
                </View>
                <View style={{flex: 1, margin: 10}}>
                    <Button title='DELETE'
                            onPress={() => {
                                let indexnum = 1;
                                if (route.params.type == "Electric") {
                                    indexnum = 0;
                                }
                                Alert.alert("Are you sure?", "", [
                                    {text: 'Yes', onPress: () => {
                                            datasource[indexnum].data.splice(route.params.index, 1);
                                            navigation.navigate("Home");
                                        }
                                    },
                                    {text: 'No'}])
                            }}
                    />
                </View>

            </View>
        </View>
    );
};

export default Edit;