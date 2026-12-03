const mongoose = require('mongoose');
const Equipment = require('../models/equipment.model');

async function seedEquipment() {
    try {
        if (
            process.env.NODE_ENV !== 'development' ||
            process.env.MONGO_DB_NAME !== 'workhours_nfc_dev'
        ) {
            throw new Error('Development environment required');
        }

        await mongoose.connect(process.env.MONGO_URI, {
            dbName: 'workhours_nfc_dev'
        });

        if (mongoose.connection.name !== 'workhours_nfc_dev') {
            throw new Error('Incorrect database');
        }

        // Long Tractor
        const equipment = await Equipment.findOneAndUpdate(
            { code: 'TRACTOR-001' },
            {
                $setOnInsert: {
                    code: 'TRACTOR-001',
                    name: 'Long',
                    brand: 'John Deere',
                    model: '4052R',
                    nfcCode: 'tractor-001',
                    active: true
                }
            },
            {
                upsert: true,
                returnDocument: 'after',
                runValidators: true
            }
        );

        console.log('Equipment ready:');
        console.log({
            code: equipment.code,
            name: equipment.name,
            nfcCode: equipment.nfcCode
        });

        // Small Tractor
        const smallEquipment = await Equipment.findOneAndUpdate(
            { code: 'TRACTOR-002' },
            {
                $setOnInsert: {
                    code: 'TRACTOR-002',
                    name: 'Small',
                    brand: 'John Deere',
                    model: 'Pending',
                    nfcCode: 'tractor-002',
                    active: true
                }
            },
            {
                upsert: true,
                returnDocument: 'after',
                runValidators: true
            }
        );

        console.log('Small equipment ready:');
        console.log({
            code: smallEquipment.code,
            name: smallEquipment.name,
            nfcCode: smallEquipment.nfcCode
        });

    } catch (error) {
        console.error('Seed failed:', error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
}

seedEquipment();