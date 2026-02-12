/**
 * Google Apps Script para integração com Google Sheets
 * Copie este código em: https://script.google.com
 * 
 * Instruções:
 * 1. Create New Project
 * 2. Copie este código
 * 3. Deploy as Web App (Execute as: Your email, Who has access: Anyone)
 * 4. Copie a URL gerada e adicione ao .env.local como NEXT_PUBLIC_GOOGLE_SCRIPT_URL
 */

function doPost(e) {
  try {
    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = spreadsheet.getSheetByName('Registros') || spreadsheet.getActiveSheet();
    
    // Extrair parâmetros
    const params = e.parameter;
    
    // Preparar row data
    const rowData = [
      new Date().toLocaleString('pt-BR'),        // Data/Hora
      params.placa || '',                         // Placa
      params.modelo || '',                        // Modelo
      params.nomeMotorista || '',                 // Motorista
      params.unidade || '',                       // Unidade
      params.kmInicial || 0,                      // KM Inicial
      params.kmFinal || 0,                        // KM Final
      (parseFloat(params.kmFinal) - parseFloat(params.kmInicial)) || 0, // KM Total
      params.destino || '',                       // Destino
      params.localRetorno || '',                  // Local Retorno
      params.dataSaida || '',                     // Data Saída
      params.codAbastecimento || ''               // Cod Abastecimento
    ];
    
    // Adicionar row à planilha
    sheet.appendRow(rowData);
    
    // Log para debugging (visualize em Executions)
    Logger.log('Nova viagem registrada: ' + params.placa);
    
    // Responder com sucesso
    return ContentService
      .createTextOutput(JSON.stringify({
        status: 'success',
        message: 'Dados sincronizados com sucesso',
        timestamp: new Date().toISOString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    Logger.log('Erro: ' + error.toString());
    return ContentService
      .createTextOutput(JSON.stringify({
        status: 'error',
        message: error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Função auxiliar para testar (execute manualmente)
function testDoPost() {
  const testEvent = {
    parameter: {
      placa: 'BEI-1D45',
      modelo: 'Renault Duster 4x4',
      nomeMotorista: 'João da Silva',
      unidade: 'CHOQUE',
      kmInicial: '1000',
      kmFinal: '1050',
      destino: 'Terminal Rodoviário',
      localRetorno: 'Base DEPPEN',
      dataSaida: '12/02/2026 08:00',
      codAbastecimento: 'AB-001'
    }
  };
  
  doPost(testEvent);
  Logger.log('Teste executado. Verifique a planilha!');
}
