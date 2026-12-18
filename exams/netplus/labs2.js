// Interactive PBQ labs for Network+: firewall/ACL rule builder (fw), flag log lines (logs).
P.push(
{id:"fw-acl",d:"sec",t:"Firewall rules: guest Wi-Fi",type:"fw",
 p:"Guest Wi-Fi users are on 10.50.0.0/24. They may use the corporate DNS server (10.0.0.53) and browse the web securely, but must never reach the internal network (10.0.0.0/16). Plain-text web is not allowed. Build the rules in order, top to bottom.",
 cols:[{n:"Action",o:["PERMIT","DENY"]},{n:"Protocol",o:["TCP","UDP","IP"]},{n:"Source",o:["ANY","10.50.0.0/24","10.0.0.0/16"]},{n:"Destination",o:["ANY","10.0.0.53","10.0.0.0/16"]},{n:"Port",o:["ANY","53","80","443","3389"]}],
 rules:[{l:"Rule 1: guests resolve names",a:[0,1,1,1,1]},{l:"Rule 2: guests can't reach anything else internal",a:[1,2,1,2,0]},{l:"Rule 3: guests browse securely",a:[0,0,1,0,3]},{l:"Rule 4: everything else",a:[1,2,0,0,0]}],
 e:"Order matters. DNS to 10.0.0.53 must be permitted before the deny for the whole internal range, because that server sits inside it. Then HTTPS (TCP 443) is allowed to anywhere else, and a final deny blocks the rest, including HTTP on 80."},
{id:"lg-sw",flag:"Problem",d:"tro",t:"Find the bad lines: switch syslog",type:"logs",
 p:"These syslog messages came from an access switch during an outage report. Select every line that points to a problem you should act on.",
 lines:[
  ['%SYS-5-CONFIG_I: Configured from console by admin',false,"A normal note that the config was changed."],
  ['%PM-4-ERR_DISABLE: bpduguard error detected on Gi1/0/12, putting Gi1/0/12 in err-disable state',true,"Someone plugged a switch into an edge port; BPDU guard shut it."],
  ['%LINK-3-UPDOWN: Interface Gi1/0/5, changed state to up',false,"A user connected a device."],
  ['%SW_MATM-4-MACFLAP_NOTIF: Host 00:1a:2b:3c:4d:5e in vlan 20 is flapping between port Gi1/0/7 and port Gi1/0/8',true,"MAC flapping between ports points to a loop."],
  ['%DHCP_SNOOPING-5-DHCP_SNOOPING_UNTRUSTED_PORT: DHCP_SNOOPING drop message on untrusted port Gi1/0/19',true,"A rogue DHCP server is answering on an access port."],
  ['%SYS-6-CLOCKUPDATE: System clock has been updated by NTP',false,"Routine time sync."],
  ['%PORT_SECURITY-2-PSECURE_VIOLATION: Security violation on Gi1/0/22, MAC 66:77:88:99:aa:bb',true,"An unauthorized device was connected to a secured port."],
  ['%CDP-4-NATIVE_VLAN_MISMATCH: Native VLAN mismatch discovered on Gi1/0/48 (1), with Core1 Gi1/0/1 (99)',true,"Mismatched native VLANs on a trunk can leak traffic and break connectivity."]],
 e:"Severity numbers help, but read the message: err-disable, MAC flapping, untrusted DHCP, port security violations and native VLAN mismatches all need action. Link up, config notices and NTP updates are normal."}
);
