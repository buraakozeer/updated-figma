export function PatientInfo() {
  return (
    <div className="bg-blue-50 mx-4 rounded-lg p-4 mb-6">
      <div className="text-center">
        <h2 className="font-semibold text-blue-800 mb-1">Hoş Geldiniz</h2>
        <p className="text-sm text-blue-600">
          Oda 302 - Hasta: Mehmet Özkan
        </p>
        <p className="text-xs text-blue-500 mt-2">
          QR kod taraması başarılı • {new Date().toLocaleDateString('tr-TR')}
        </p>
      </div>
    </div>
  );
}