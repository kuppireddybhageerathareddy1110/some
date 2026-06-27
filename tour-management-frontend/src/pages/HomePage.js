import React from 'react';
import TourList from '../components/TourList';

const HomePage = () => {
    return (
        <div style={{ padding: '20px', textAlign: 'center' }}>
            <h1 style={{ marginBottom: '20px' }}>Tour Management</h1>
            <TourList />
        </div>
    );
};

export default HomePage;
