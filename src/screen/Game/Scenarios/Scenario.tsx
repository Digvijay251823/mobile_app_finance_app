import React, { useState } from 'react'
import CustomModal from '../../../components/Modal'
import { ThemedView } from '../../../components/ThemedView'

function Scenario() {
    const [isOpen, setIsOpen] = useState(false)
    return (
        <CustomModal visible={isOpen} onClose={() => setIsOpen(false)}>
            <ThemedView>

            </ThemedView>
        </CustomModal>
    )
}

export default Scenario