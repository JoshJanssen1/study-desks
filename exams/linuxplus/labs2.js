// Interactive PBQ labs for Linux+: firewall rule builder (fw), flag log lines (logs).
P.push(
{id:"fw-web",d:"sec",t:"Firewall rules: harden a web server",type:"fw",
 p:"A Linux web server should serve HTTPS to everyone, allow SSH only from the admin subnet 10.10.5.0/24, let the monitoring server (10.10.9.9) pull node exporter metrics on TCP 9100, and drop everything else inbound. Build the rules in order.",
 cols:[{n:"Action",o:["ACCEPT","DROP"]},{n:"Protocol",o:["tcp","udp","all"]},{n:"Source",o:["any","10.10.5.0/24","10.10.9.9"]},{n:"Port",o:["any","22","80","443","9100"]}],
 rules:[{l:"Rule 1: web clients",a:[0,0,0,3]},{l:"Rule 2: admin SSH",a:[0,0,1,1]},{l:"Rule 3: monitoring metrics",a:[0,0,2,4]},{l:"Rule 4: default inbound",a:[1,2,0,0]}],
 e:"With firewalld this looks like --add-service=https, a rich rule for SSH from 10.10.5.0/24, a rich rule for 9100 from 10.10.9.9, and a drop default. Opening port 80 or SSH to any source breaks the requirements."},
{id:"lg-journal",flag:"Problem",d:"tro",t:"Find the bad lines: journal after a reboot",type:"logs",
 p:"A server came back from a reboot but the web app is down. Select every journal line that explains a real problem.",
 lines:[
  ['systemd[1]: Started OpenSSH server daemon.',false,"SSH started normally."],
  ['systemd[1]: data.mount: Mount process exited, code=exited, status=32/n/a',true,"The /data mount failed, likely a wrong fstab entry or missing disk."],
  ['systemd[1]: Dependency failed for Local File Systems.',true,"Knock-on failure from the broken mount."],
  ['chronyd[612]: Selected source 192.0.2.10',false,"Time sync is working."],
  ['nginx[901]: nginx: [emerg] bind() to 0.0.0.0:443 failed (98: Address already in use)',true,"Another process already holds port 443."],
  ['kernel: Out of memory: Killed process 1422 (java) total-vm:8123456kB',true,"The OOM killer stopped the app server."],
  ['setroubleshoot[1501]: SELinux is preventing /usr/sbin/nginx from read access on the file index.html.',true,"A wrong SELinux label is blocking web content."],
  ['systemd-logind[700]: New session 3 of user admin.',false,"An admin logged in."]],
 e:"Mount failures, dependency failures, port conflicts, OOM kills and SELinux denials each stop services. Fix the fstab entry, find the port owner with ss -tulpn, size memory or limits, and relabel content with restorecon."}
);
