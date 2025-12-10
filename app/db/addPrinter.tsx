'use server';

import { db } from ".";
import { printers } from "./schema";

export async function addPrinter(formData: FormData) {
    const name = formData.get('name');
    const ipaddr = formData.get('ipaddr');
    const api_key = formData.get('api_key');
    const printer_uuid = formData.get('printer_uuid');
    const model = formData.get('model');
    const serial_number = formData.get('serial_number');
    const is_active = formData.get('is_active');
    const is_online = formData.get('is_online');
    const details = formData.get('details');
    
    // Validate name
    if (!name || typeof name !== 'string' || !name.trim()) {
        return { error: 'Name is required' };
    }
    
    // Build values object, only including fields with actual values
    const values: {
        name: string;
        ipaddr?: string;
        api_key?: string;
        printer_uuid?: string;
        model?: string;
        serial_number?: string;
        is_active?: boolean;
        is_online?: boolean;
        details?: object;
    } = {
        name: name.trim(),
    };
    
    // Only add fields if they have non-empty string values
    if (ipaddr && typeof ipaddr === 'string' && ipaddr.trim()) {
        values.ipaddr = ipaddr.trim();
    }
    if (api_key && typeof api_key === 'string' && api_key.trim()) {
        values.api_key = api_key.trim();
    }
    if (printer_uuid && typeof printer_uuid === 'string' && printer_uuid.trim()) {
        const uuidValue = printer_uuid.trim();
        // Validate UUID format (basic check for standard UUID v4 format)
        const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
        if (!uuidRegex.test(uuidValue)) {
            return { error: 'Printer UUID must be in valid UUID format (e.g., 550e8400-e29b-41d4-a716-446655440000)' };
        }
        values.printer_uuid = uuidValue;
    }
    if (model && typeof model === 'string' && model.trim()) {
        values.model = model.trim();
    }
    if (serial_number && typeof serial_number === 'string' && serial_number.trim()) {
        values.serial_number = serial_number.trim();
    }
    
    // Handle boolean fields (checkboxes return 'on' when checked, null when unchecked)
    if (is_active !== null) {
        values.is_active = is_active === 'on' || is_active === 'true';
    }
    if (is_online !== null) {
        values.is_online = is_online === 'on' || is_online === 'true';
    }
    
    // Handle details JSON field
    if (details && typeof details === 'string' && details.trim()) {
        try {
            values.details = JSON.parse(details.trim());
        } catch (e) {
            return { error: 'Invalid JSON format in details field' };
        }
    }
    
    try {
        const result = await db.insert(printers).values(values);
        return { success: true, result };
    } catch (error) {
        console.error('Error inserting printer:', error);
        return { error: 'Failed to add printer', details: error instanceof Error ? error.message : String(error) };
    }
}