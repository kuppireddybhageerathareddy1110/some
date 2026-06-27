import React from 'react';
import AddTour from '../components/tours/AddTour';

const AddTourPage = () => {
    return (
        <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
            <h1>Add a New Tour</h1> {/* Page heading for clarity */}
            <AddTour />
        </div>
    );
};

export default AddTourPage;
