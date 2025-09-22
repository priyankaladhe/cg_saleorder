const cds = require('@sap/cds');
const axios = require('axios');
 
module.exports = cds.service.impl(async function () {
 
  // Custom action/event "getdata"
  this.on('getdata', async (req) => {
    try {
      // Call Northwind OData V4 service directly
      const response = await axios.get(
        'https://services.odata.org/V4/Northwind/Northwind.svc/Products?$format=json'
      );
 
      // Return the value array so UI5 can bind directly
      return response.data;
    } catch (error) {
      console.error('Error calling Northwind API:', error.message);
      req.error(500, 'Failed to fetch Northwind data');
    }
  });
 
});