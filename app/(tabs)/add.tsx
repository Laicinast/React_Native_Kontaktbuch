import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useState } from 'react';
import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';

const Add = () => {
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [mail, setMail] = useState('');

    const handleSubmit = async () => {
        if(name && phone && mail) {
            const contact = {name, phone, mail};
            const existingContactsString = await AsyncStorage.getItem('contacts'); //Storage laden
            let contacts: { name: string; phone: string; mail: string }[] = [];

            if(existingContactsString) {
                contacts = JSON.parse(existingContactsString);
            }

            contacts.push(contact);

            await AsyncStorage.setItem('contacts', JSON.stringify(contacts));   //im permanenten Speciher, speichern

            Alert.alert ('Kontakt gespeichert', 'Name: ' + name + '\nTelefonnumer: ' + phone + '\nE-Mail: ' + mail);

            setName('');
            setPhone('');
            setMail('');
        } else {
            Alert.alert('Fehler', 'Bitte alles ausfüllen.');
        }
    };

    return (
        <View style={styles.container}>
        <Text style={styles.titel}> Neuen Kontakt hinzufügen </Text>
        <Text> Name:</Text>
        <TextInput style={styles.input} value={name} onChangeText={setName}/>

        <Text> Telefonnummer:</Text>
        <TextInput style={styles.input} value={phone} onChangeText={setPhone}/>

        <Text> E-Mail:</Text>
        <TextInput style={styles.input} value={mail} onChangeText={setMail}/>

        <Button title="Kontakt speichern" color={'#d65157ff'} onPress={handleSubmit}></Button>

        </View>
    )
}

export default Add

const styles = StyleSheet.create({
    container: {
        padding: 20,
    },

    titel: {
        fontSize: 30,
        fontWeight: 'bold', 
        marginBottom: 20,  
        marginTop: 50,
        textAlign: 'center', 
    },

    input: {
        borderColor: 'grey',
        borderWidth: 1,
        marginTop: 10,
        marginBottom: 10,
        height: 40,
        padding: 10,
    },

})