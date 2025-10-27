import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useEffect, useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const ContactList = () => {
    const [contacts, setContacts] = useState([]);

    // Kontakte laden, wenn der Tab fokussiert wird
    useFocusEffect(
        useCallback(() => {
            loadContacts();
        }, [])
    );

    // Kontakte beim Start laden
    useEffect(() => {
        loadContacts();
    }, []);

    // Funktion zum Laden der Kontakte
    const loadContacts = async () => {
        try {
            const existingContactsString = await AsyncStorage.getItem('contacts');
            if (existingContactsString) {
                const loadedContacts = JSON.parse(existingContactsString);
                setContacts(loadedContacts);
            }
        } catch (error) {
            console.error('Fehler beim Laden:', error);
        }
    };

    // Funktion zum Löschen eines Kontakts
    const deleteContact = async (nameToRemove: string) => {
        try {
            const existingContactsString = await AsyncStorage.getItem('contacts');
            if (!existingContactsString) return;

            const contactsList = JSON.parse(existingContactsString);

            // Filtert den Kontakt heraus, dessen Name übereinstimmt
            const updatedContacts = contactsList.filter(
                (contact: { name: string }) => contact.name !== nameToRemove
            );

            // Neue Liste speichern
            await AsyncStorage.setItem('contacts', JSON.stringify(updatedContacts));

            // State aktualisieren, damit die Liste neu gerendert wird
            setContacts(updatedContacts);

            Alert.alert('Kontakt gelöscht', `Der Kontakt "${nameToRemove}" wurde entfernt.`);
        } catch (error) {
            console.error('Fehler beim Löschen:', error);
            Alert.alert('Fehler', 'Kontakt konnte nicht gelöscht werden.');
        }
    };

    // Render-Funktion für jeden Kontakt
    const renderItem = ({ item }) => (
        <View style={styles.contactItem}>
            <View >
                <Text style={styles.contactTitel}>{item.name}</Text>
                <Text>{item.phone}</Text>
                <Text style={styles.contactMail}>{item.mail}</Text>
            </View>
            <TouchableOpacity 
                style={styles.deleteButton} 
                onPress={() => deleteContact(item.name)}
            >
                <Text style={styles.deleteButtonText}>🗑️</Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <View>
        <Text style={styles.titel}>Neueste Kontakte</Text>
        <FlatList
            data={contacts}
            renderItem={renderItem}
            keyExtractor={(item, index) => item.name + index}
        />
    </View>
    );
};

const styles = StyleSheet.create({
    contactItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
    },
    contactTitel: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 5,
    },

    contactMail: {
        fontStyle: 'italic',
        marginBottom: 10,
    },

    titel: {
        fontSize: 30,
        fontWeight: 'bold',
        marginTop: 50, 
        marginBottom: 20,  
        padding: 20, 
        textAlign: 'center',
    },

     deleteButton: {
        backgroundColor: '#d65157ff',
        padding: 10,
        borderRadius: 5,
        marginLeft: 10,
    },
    
    deleteButtonText: {
        fontSize: 20,
    },
});

export default ContactList;