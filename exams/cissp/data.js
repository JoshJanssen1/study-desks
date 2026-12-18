// CISSP content (ISC2 exam outline effective April 15, 2024): domains, glossary, drills, diagrams and links.
const D={srm:{n:'Security and Risk Management',w:16},asset:{n:'Asset Security',w:10},arch:{n:'Security Architecture and Engineering',w:13},net:{n:'Communication and Network Security',w:13},iam:{n:'Identity and Access Management',w:13},sat:{n:'Security Assessment and Testing',w:12},ops:{n:'Security Operations',w:13},sdlc:{n:'Software Development Security',w:10}};

const G=[
["ISC2 Code of Ethics canons","1) Protect society, the common good, public trust and the infrastructure. 2) Act honorably, honestly, justly, responsibly and legally. 3) Provide diligent and competent service to principals. 4) Advance and protect the profession. Apply them in that order.","srm"],
["CIA triad and more","Confidentiality, integrity, availability, plus authenticity and non-repudiation.","srm"],
["Due care vs due diligence","Due diligence is researching and understanding risk; due care is acting reasonably on it. Failing due care can mean negligence.","srm"],
["Security governance","Board and senior management set direction, accountability and oversight. Senior management is ultimately responsible for security.","srm"],
["Policy hierarchy","Policies (mandatory, high level), standards (specific mandatory requirements), baselines (minimum configurations), procedures (steps) and guidelines (recommendations).","srm"],
["Quantitative risk","AV × EF = SLE; SLE × ARO = ALE. Safeguard value = ALE before − ALE after − annual cost of the safeguard.","srm"],
["Risk responses","Mitigate, transfer, avoid or accept. Risk rejection (ignoring it) is never acceptable.","srm"],
["Control types","Preventive, detective, corrective, deterrent, recovery, compensating and directive, implemented as administrative, technical or physical controls.","srm"],
["Threat modeling","STRIDE, PASTA, VAST and attack trees. Done early in design.","srm"],
["Supply chain risk management","Assess suppliers, require security in contracts, use SBOMs and monitor vendors continuously.","srm"],
["BCP vs DRP","Business continuity keeps critical business functions running; disaster recovery restores IT systems after a disruption.","srm"],
["BIA outputs","Critical processes, MTD (maximum tolerable downtime), RTO, RPO and resource dependencies.","srm"],
["Intellectual property","Copyright (expression), trademark (brand), patent (invention, about 20 years), trade secret (kept secret, protected by NDAs).","srm"],
["Privacy laws","GDPR (EU), HIPAA (US health), GLBA (US finance), CCPA/CPRA (California), plus breach notification laws.","srm"],
["Personnel security","Background checks, NDAs, job rotation, mandatory vacation, separation of duties and least privilege, with secure offboarding.","srm"],
["Data classification","Government: Top Secret, Secret, Confidential, Unclassified. Commercial: confidential/proprietary, private, sensitive, public.","asset"],
["Data roles","Owner (accountable, classifies), custodian (implements controls), steward (data quality), controller and processor (privacy), subject (the person).","asset"],
["Data states","At rest, in transit and in use, each needing its own protections.","asset"],
["Data lifecycle","Create, store, use, share, archive, destroy.","asset"],
["Data remanence","Data left behind after deletion. Clearing (overwrite), purging (degauss, crypto-erase) and destruction remove it.","asset"],
["Media sanitization","NIST SP 800-88: clear, purge, destroy. Degaussing doesn’t work on SSDs; use crypto-erase or destruction.","asset"],
["Scoping and tailoring","Scoping picks which baseline controls apply; tailoring adjusts them to the organization.","asset"],
["DRM and DLP","Digital rights management controls use of content; DLP detects and blocks sensitive data leaving.","asset"],
["Security models","Bell-LaPadula (confidentiality: no read up, no write down), Biba (integrity: no read down, no write up), Clark-Wilson (well-formed transactions, separation of duties), Brewer-Nash (conflict of interest).","arch"],
["Trusted computing base","All hardware, firmware and software that enforce security. The reference monitor mediates every access and must be tamperproof, always invoked and verifiable.","arch"],
["Common Criteria","Evaluates products against a protection profile; EAL1–EAL7 express assurance level.","arch"],
["Secure design principles","Least privilege, defense in depth, secure defaults, fail securely, separation of duties, keep it simple, zero trust, privacy by design, shared responsibility.","arch"],
["Symmetric cryptography","One shared key. Fast, used for bulk data. AES is the standard. n users need n(n−1)/2 keys.","arch"],
["Asymmetric cryptography","Public and private key pairs (RSA, ECC, Diffie-Hellman) for key exchange and digital signatures. n users need 2n keys.","arch"],
["Digital signature","Hash the message, then encrypt the hash with the sender’s private key. Provides integrity, authentication and non-repudiation.","arch"],
["PKI","CAs issue certificates binding identities to public keys. Revocation via CRL or OCSP.","arch"],
["Cryptanalytic attacks","Brute force, known plaintext, chosen plaintext, chosen ciphertext, birthday, meet-in-the-middle and side-channel attacks.","arch"],
["Cloud service models","IaaS, PaaS and SaaS, with the customer’s responsibility shrinking as you move up.","arch"],
["Physical security","Site selection, CPTED, layered barriers, mantraps, badge access, CCTV, fire suppression and HVAC.","arch"],
["Fire classes (US)","A: common combustibles; B: liquids; C: electrical; D: metals; K: cooking oils. Gas systems protect data centers without water damage.","arch"],
["OSI model","7 Application, 6 Presentation, 5 Session, 4 Transport, 3 Network, 2 Data Link, 1 Physical.","net"],
["TCP/IP model","Application, Transport, Internet and Link (network access) layers.","net"],
["Secure protocols","SSH replaces Telnet, SFTP/FTPS replace FTP, HTTPS replaces HTTP, LDAPS replaces LDAP, SNMPv3 replaces v1/v2c.","net"],
["IPsec","AH gives integrity and authentication; ESP adds confidentiality. Transport mode protects the payload; tunnel mode protects the whole packet.","net"],
["Firewall types","Packet filtering, stateful inspection, application (proxy), next-generation firewalls and WAFs.","net"],
["Network segmentation","VLANs, DMZ/screened subnet, microsegmentation and software-defined networking.","net"],
["Wireless security","WPA3 with SAE; enterprise mode with 802.1X and EAP-TLS. WEP and WPA-TKIP are broken.","net"],
["Converged protocols","FCoE, iSCSI, VoIP and MPLS carry storage, voice and other traffic over IP networks.","net"],
["Network attacks","SYN flood, smurf, DNS poisoning, ARP spoofing, on-path attacks and VLAN hopping.","net"],
["Identification, authentication, authorization, accountability","Claim an identity, prove it, get permissions, and be held responsible through logging.","iam"],
["Authentication factors","Something you know, have, are; plus somewhere you are and something you do.","iam"],
["Biometric errors","Type I = false rejection (FRR). Type II = false acceptance (FAR), the more dangerous one. CER/EER is where they meet; lower is better.","iam"],
["Access control models","DAC (owner decides), MAC (labels and clearances), RBAC (roles), rule-based, ABAC (attributes) and risk-based.","iam"],
["Kerberos","Uses a KDC with an authentication service and ticket-granting service. Tickets, symmetric keys and time sync matter.","iam"],
["Federation and SSO","SAML, OAuth 2.0 and OpenID Connect let identities work across organizations and apps.","iam"],
["Identity lifecycle","Provisioning, review (access recertification), changes, and deprovisioning when people move or leave.","iam"],
["Privilege creep","Users gathering permissions over time as they change roles. Fixed with regular access reviews.","iam"],
["Vulnerability scan vs pen test","Scans find possible weaknesses; penetration tests exploit them to show real impact.","sat"],
["Audit types","Internal, external and third-party audits. SOC 1 (financial controls), SOC 2 (security, availability, etc.), SOC 3 (public summary).","sat"],
["SOC 2 Type I vs II","Type I: design of controls at a point in time. Type II: operating effectiveness over a period.","sat"],
["Code testing","Static (SAST, code review), dynamic (DAST), fuzzing, interface testing, misuse case testing and test coverage analysis.","sat"],
["Synthetic vs RUM","Synthetic transactions script user actions to test systems; real user monitoring watches actual users.","sat"],
["Key metrics","KPIs measure performance; KRIs warn of rising risk. Account management and backup verification data are reviewed regularly.","sat"],
["Investigation types","Administrative, criminal, civil, regulatory and industry-standard investigations, with different burdens of proof.","ops"],
["Evidence","Must be relevant, material and competent. Types: real, documentary, testimonial, demonstrative. Best evidence rule prefers originals.","ops"],
["Incident management steps","Detection, response, mitigation, reporting, recovery, remediation and lessons learned.","ops"],
["Change management","Request, review, approve, test, implement, document. Emergency changes are documented afterward.","ops"],
["Backups","Full, incremental (changes since last backup, clears archive bit) and differential (changes since last full).","ops"],
["Recovery sites","Hot (ready now), warm (partly ready), cold (space and power only), mobile, and reciprocal agreements.","ops"],
["DR testing","Read-through/checklist, structured walk-through (tabletop), simulation, parallel test and full interruption.","ops"],
["Need to know and least privilege","Access only to what a job requires. Privileged accounts are monitored closely.","ops"],
["SDLC","Initiation, development/acquisition, implementation, operation/maintenance and disposal, with security in every phase.","sdlc"],
["Development methodologies","Waterfall, spiral, agile (Scrum), DevOps and DevSecOps.","sdlc"],
["Maturity models","CMMI levels 1–5 (initial, managed, defined, quantitatively managed, optimizing) and OWASP SAMM.","sdlc"],
["Database security","ACID transactions, views and polyinstantiation to prevent inference; aggregation and inference attacks.","sdlc"],
["Secure coding","Input validation, output encoding, parameterized queries, error handling, and secure use of APIs and third-party code.","sdlc"],
["Software assurance","Code signing, SCA and SBOMs, and assessing acquired and open-source software.","sdlc"]
];

const P=[
{id:"o-bcp",d:"srm",t:"Business continuity planning",type:"order",p:"Put the NIST SP 800-34 contingency planning steps in order.",items:["Develop the contingency planning policy","Conduct the business impact analysis","Identify preventive controls","Create recovery strategies","Develop the contingency plan","Test, train and exercise","Maintain the plan"],e:"Policy first, then the BIA drives everything else. Plans must be tested and kept current."},
{id:"o-ir",d:"ops",t:"Incident management (CISSP)",type:"order",p:"Put the CISSP incident management steps in order.",items:["Detection","Response","Mitigation","Reporting","Recovery","Remediation","Lessons learned"],e:"Detect, respond with the team, mitigate to contain, report, recover, fix root causes and learn."},
{id:"o-sdlc",d:"sdlc",t:"System development life cycle",type:"order",p:"Put the SDLC phases in order.",items:["Initiation (define need and security requirements)","Development or acquisition","Implementation and assessment","Operation and maintenance","Disposal"],e:"Security belongs in every phase, starting with requirements in initiation and ending with secure disposal."},
{id:"m-models",d:"arch",t:"Security models",type:"match",p:"Match each rule to its security model.",opts:["Bell-LaPadula","Biba","Clark-Wilson","Brewer-Nash","Take-Grant","Graham-Denning"],rows:[["No read up, no write down: protects confidentiality",0],["No read down, no write up: protects integrity",1],["Users change data only through well-formed transactions and separation of duties",2],["Prevents conflicts of interest (Chinese Wall)",3],["Uses take, grant, create and remove rights in a graph",4],["Defines eight protection rights for securely creating and deleting subjects and objects",5]],e:"Bell-LaPadula is about secrecy, Biba is about integrity, Clark-Wilson uses access triples, and Brewer-Nash changes access based on what you’ve already seen."},
{id:"m-osi",d:"net",t:"OSI layers",type:"match",p:"Match each item to its OSI layer.",opts:["7 Application","6 Presentation","5 Session","4 Transport","3 Network","2 Data Link","1 Physical"],rows:[["HTTP, SMTP, DNS",0],["Encryption, compression and format translation (JPEG, ASCII)",1],["NetBIOS and RPC session setup",2],["TCP and UDP with port numbers",3],["IP routing and ICMP",4],["MAC addresses, switches and ARP",5],["Cables, hubs and signals",6]],e:"Please Do Not Throw Sausage Pizza Away (layers 1 to 7)."},
{id:"m-ac",d:"iam",t:"Access control models",type:"match",p:"Match each description to its access control model.",opts:["DAC","MAC","RBAC","Rule-based","ABAC"],rows:[["The file owner decides who can read the file",0],["Labels and clearances, enforced by the system",1],["Permissions come from the user’s job role",2],["A firewall allows traffic only during business hours",3],["Access depends on department, device type and location together",4]],e:"DAC is owner-driven, MAC is label-driven, RBAC is role-driven, rule-based applies global rules and ABAC evaluates attributes."},
{id:"m-dr",d:"ops",t:"Recovery and testing",type:"match",p:"Match each description to the right term.",opts:["Hot site","Warm site","Cold site","Parallel test","Full interruption test","Tabletop (structured walk-through)","Differential backup","Incremental backup"],rows:[["Fully equipped and ready within hours",0],["Has hardware but needs data loaded",1],["Space and power only",2],["Recovery site runs alongside production without stopping it",3],["Production is shut down and moved to the recovery site",4],["Team talks through a scenario in a meeting",5],["Everything changed since the last full backup",6],["Only what changed since the last backup of any kind",7]],e:"Full interruption is the most realistic and the most risky test. Restoring needs the full plus the last differential, or the full plus every incremental."},
{id:"pl-ctrl",d:"srm",t:"Classify the controls",type:"place",p:"Match each control to its type.",opts:["Preventive","Detective","Corrective","Deterrent","Recovery","Compensating","Directive"],zones:[{n:"Before an incident",s:[{l:"A. Door lock on the server room",a:0},{l:"B. ‘Area under video surveillance’ sign",a:3},{l:"C. Acceptable use policy employees must follow",a:6}]},{n:"During an incident",s:[{l:"D. Intrusion detection system alert",a:1},{l:"E. Antivirus quarantines an infected file",a:2}]},{n:"After or instead",s:[{l:"F. Restoring servers from backup",a:4},{l:"G. Extra monitoring because a legacy system can’t be patched",a:5}]}],e:"Preventive stops, detective finds, corrective fixes, deterrent discourages, recovery restores, compensating substitutes and directive tells people what to do."}
];

const DG=[
{id:"ethics",d:"srm",t:"ISC2 Code of Ethics",s:"Apply the canons in order",h:()=>flow([["1. Society","Protect society, the common good, public trust and infrastructure"],["2. Honor","Act honorably, honestly, justly, responsibly and legally"],["3. Principals","Provide diligent and competent service"],["4. Profession","Advance and protect the profession"]]),k:["When canons conflict, the earlier one wins.","Exam questions often test the order.","Think like a manager: protect people and the organization first."]},
{id:"risk",d:"srm",t:"Quantitative risk",s:"",h:()=>flow([["AV","Asset value"],["× EF","Exposure factor"],["= SLE","Single loss expectancy"],["× ARO","Annual rate of occurrence"],["= ALE","Annualized loss expectancy"]]),k:["Safeguard value = ALE before − ALE after − annual safeguard cost.","Total risk = threats × vulnerabilities × asset value; residual risk = total risk − controls gap.","Senior management accepts residual risk."]},
{id:"models",d:"arch",t:"Security models",s:"",h:()=>`<div class="scroll"><table class="htable"><thead><tr><th>Model</th><th>Protects</th><th>Rules</th></tr></thead><tbody>${[["Bell-LaPadula","Confidentiality","Simple: no read up. Star: no write down."],["Biba","Integrity","Simple: no read down. Star: no write up."],["Clark-Wilson","Integrity","Access triple: subject, program, object. Separation of duties."],["Brewer-Nash","Conflict of interest","Access changes based on prior access."],["Graham-Denning / HRU","Rights management","How subjects and objects are created and rights changed."]].map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table></div>`,k:["Bell-LaPadula is military secrecy; Biba is the opposite direction for integrity.","Star (*) property is about writing.","Clark-Wilson is common in commercial systems."]},
{id:"osi",d:"net",t:"OSI and TCP/IP",s:"",h:()=>`<div class="scroll"><table class="htable"><thead><tr><th>OSI</th><th>TCP/IP</th><th>Examples</th></tr></thead><tbody>${[["7 Application","Application","HTTP, DNS, SMTP"],["6 Presentation","Application","TLS formatting, JPEG"],["5 Session","Application","RPC, NetBIOS"],["4 Transport","Transport","TCP, UDP"],["3 Network","Internet","IP, ICMP, IPsec"],["2 Data Link","Link","Ethernet, ARP, switches"],["1 Physical","Link","Cables, signals, hubs"]].map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table></div>`,k:["Routers work at layer 3, switches at layer 2.","Firewalls can work from layer 3 up to 7.","Know where each protocol and device lives."]},
{id:"kerb",d:"iam",t:"Kerberos",s:"",h:()=>flow([["User logs in","Requests a TGT from the AS"],["KDC","Issues TGT"],["TGS","Exchanges TGT for a service ticket"],["Service","Validates ticket, grants access"]]),k:["The KDC is a single point of failure; make it redundant.","Time sync is required (default 5-minute skew).","Uses symmetric cryptography."]},
{id:"crypto",d:"arch",t:"Cryptography essentials",s:"",h:()=>`<div class="scroll"><table class="htable"><thead><tr><th>Goal</th><th>How</th></tr></thead><tbody>${[["Confidentiality","Encrypt (AES for data, RSA/ECC to exchange keys)"],["Integrity","Hash (SHA-2/SHA-3)"],["Authentication + integrity","HMAC or digital signature"],["Non-repudiation","Digital signature with the sender’s private key"],["Send someone a secret","Encrypt with the recipient’s public key"]].map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td></tr>`).join('')}</tbody></table></div>`,k:["Symmetric keys needed: n(n−1)/2. Asymmetric: 2n.","Sign with your private key; others verify with your public key.","Symmetric crypto alone can’t give non-repudiation."]},
{id:"bcp",d:"ops",t:"Recovery objectives",s:"",h:()=>flow([["Disruption","Incident occurs"],["RPO","How much data can we lose?"],["RTO","How fast must it be back?"],["WRT","Work recovery time to verify"],["MTD","RTO + WRT must stay under MTD"]]),k:["The BIA sets these values.","Recovery site choice follows from RTO and cost.","Test plans regularly; full interruption tests are the riskiest."]},
{id:"sdlc",d:"sdlc",t:"Secure development",s:"",h:()=>flow([["Requirements","Security and privacy needs"],["Design","Threat model"],["Build","Secure coding, SAST, SCA"],["Test","DAST, fuzzing, misuse cases"],["Deploy","Hardening, signing, change control"],["Operate","Patch, monitor, retire securely"]]),k:["Fixing flaws early is far cheaper.","Code review and testing are part of change management.","CMMI and SAMM measure process maturity."]}
];
function flow(a){return `<div class="flow">${a.map(([t,s])=>`<div><b>${t}</b><span>${s}</span></div>`).join('<div class="ar" aria-hidden="true">→</div>')}</div>`}

const X=[["CISSP exam format","Computerized adaptive test: 100–150 items in up to 3 hours. Pass at 700 of 1,000. You can’t go back to earlier questions.","srm"],["Think like a manager","On judgment questions, pick the answer that protects people first, then follows policy and manages risk, rather than the most technical fix.","srm"]];
const C=[...G,...X].map(g=>({id:g[0],f:g[0],b:g[1],d:g[2]}));

const L=[
["https://www.isc2.org/Certifications/CISSP/cissp-exam-outline","ISC2 CISSP exam outline","The official outline (effective April 15, 2024) with every domain and subtopic. Use it as your checklist.","Official ISC2","Free"],
["https://isc2.org/certificatons/CISSP-CAT","ISC2 CISSP CAT FAQ","How the computerized adaptive test works, timing and what to expect.","Official ISC2","Free"],
["https://www.isc2.org/Insights/2026/11/cissp-exam-outline-update","2027 CISSP outline update","ISC2’s notice that a new outline takes effect April 15, 2027. Test before then and the current outline applies.","Official ISC2","Free"],
["https://www.oreilly.com/library/view/isc2-cissp-certified/9781394254699/","CISSP Official Study Guide, 10th ed.","The Sybex official study guide by Chapple, Stewart and Gibson, updated for the 2024 outline.","Books","Paid"],
["https://destcert.com/resources/cissp-books-study-guides-cissp-certification/","Destination Certification book guide","Comparison of the main CISSP books, including the official CBK reference and practice tests.","Books","Free"],
["https://www.udemy.com/course/cisspcertification/","Andrew Romdahl CISSP course (Udemy)","Video course focused on the CISSP mindset and scenario questions, with about 800 practice questions.","Video courses","Paid"],
["https://infosecinstitute.com/resources/cissp/cissp-resources/","Infosec free CISSP resources","Roundup of free videos, practice questions and books, plus the official practice tests.","Practice and free resources","Free"]
];
const LCAT=["Official ISC2","Video courses","Books","Practice and free resources"];
