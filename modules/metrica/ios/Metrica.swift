import AppMetricaCore

@objc(Metrica)
class Metrica: NSObject {

  @objc func activate(_ apiKey: String) {
    let configuration = AppMetricaConfiguration(apiKey: apiKey)
    AppMetrica.activate(with: configuration!)
  }

  @objc func reportEvent(_ eventName: String, _ params: [AnyHashable : Any]?) {
    AppMetrica.reportEvent(name: eventName, parameters: params)
  }

}
