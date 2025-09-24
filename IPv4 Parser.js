function ipv4Parser(ip, mask){
  let Ip = ip.split('.').map(Number);
  let MA = mask.split('.').map(Number);

  let network = [];
  let host = [];

  for (let i = 0; i < 4; i++) {
    network.push(Ip[i] & MA[i]);
    host.push(Ip[i] - network[i]);
  }

  return [network.join('.'), host.join('.')];
}