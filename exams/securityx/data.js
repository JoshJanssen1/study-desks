// SecurityX CAS-005 content: domains, glossary, labs, diagrams and links.
const D={grc:{n:'Governance, Risk and Compliance',w:20},arch:{n:'Security Architecture',w:27},eng:{n:'Security Engineering',w:31},ops:{n:'Security Operations',w:22}};

const G=[
["Security program documents","Policies set direction, standards make them measurable, procedures give the steps and guidelines offer advice.","grc"],
["Governance frameworks","NIST CSF 2.0 (Govern, Identify, Protect, Detect, Respond, Recover), ISO/IEC 27001 and 27002, COBIT, and CIS Controls.","grc"],
["Risk appetite vs tolerance","Appetite is how much risk the organization is willing to pursue; tolerance is the acceptable variation around it.","grc"],
["Quantitative risk","SLE = asset value × exposure factor; ALE = SLE × ARO. Compare ALE against the yearly cost of a control.","grc"],
["Risk treatment","Mitigate, transfer (insurance, contracts), avoid (stop the activity) or accept (documented by an owner).","grc"],
["Inherent vs residual risk","Inherent risk exists before controls; residual risk remains after them.","grc"],
["Third-party risk","Vendor assessments, right-to-audit clauses, SOC 2 reports, SBOMs and ongoing monitoring of suppliers.","grc"],
["SOC 2 Type II","Auditor report on how well a service organization’s controls operated over a period, usually 6–12 months.","grc"],
["GDPR","EU privacy law: lawful basis, data subject rights, 72-hour breach notice, data protection officers and cross-border transfer rules.","grc"],
["PCI DSS / HIPAA / SOX","Payment card data security, US health information protection, and US financial reporting controls.","grc"],
["CMMC","US Department of Defense program that certifies contractors’ protection of controlled unclassified information.","grc"],
["Data roles","Owner sets classification, custodian runs controls, controller decides how personal data is used, processor handles it for the controller.","grc"],
["Threat modeling","Structured analysis of what can go wrong: STRIDE, PASTA, attack trees and MITRE ATT&CK.","grc"],
["STRIDE","Spoofing, Tampering, Repudiation, Information disclosure, Denial of service, Elevation of privilege.","grc"],
["AI governance","Policies for approved AI use, data handling, model risk, human oversight and testing for bias, leakage and prompt injection.","grc"],
["Business impact analysis","Identifies critical processes and sets RTO, RPO and maximum tolerable downtime.","grc"],
["Zero trust","Never trust by network location. Every request is authenticated, authorized and checked for device health and context.","arch"],
["Policy decision and enforcement points","The PDP (policy engine and administrator) decides; the PEP allows or blocks the session.","arch"],
["Microsegmentation","Fine-grained network policies between workloads to limit lateral movement.","arch"],
["SASE / SSE","Cloud-delivered networking and security: SD-WAN plus secure web gateway, CASB, ZTNA and firewall as a service.","arch"],
["CASB","Cloud access security broker: visibility and policy control over SaaS use, including shadow IT and data loss.","arch"],
["Defense in depth","Layered, overlapping controls so one failure doesn’t lead to compromise.","arch"],
["High availability","Redundant components, load balancing and failover clustering to remove single points of failure.","arch"],
["Secure SDLC / DevSecOps","Security built into every stage: threat modeling, SAST, SCA, DAST, IaC scanning, signed builds and gated pipelines.","arch"],
["Software supply chain","SBOMs, dependency pinning, signed artifacts (Sigstore), provenance (SLSA) and trusted repositories.","arch"],
["Federation","Trusting identities from another domain. SAML for enterprise web SSO, OpenID Connect for modern apps, OAuth 2.0 for delegated authorization.","arch"],
["Privileged access management","Vaulted credentials, just-in-time elevation, session recording and approval workflows for admins.","arch"],
["Conditional access","Policies that grant access based on user, device compliance, location, risk and application.","arch"],
["Data loss prevention","Inspects data in motion, at rest and in use to block or alert on sensitive content leaving.","arch"],
["Data classification and labeling","Public, internal, confidential, restricted (or government levels). Labels drive DLP and encryption.","arch"],
["Cloud shared responsibility","Provider secures the cloud; the customer secures what they put in it. The split depends on IaaS, PaaS or SaaS.","arch"],
["Containers and Kubernetes","Image scanning, signed images, least-privilege pods, network policies, secrets management and admission control.","arch"],
["SAML","XML-based federation. The IdP signs assertions; the SP validates the signature, audience, time window and certificate.","eng"],
["OIDC and OAuth 2.0","OAuth grants access tokens for APIs; OIDC adds an ID token (JWT) to prove who the user is. Use authorization code flow with PKCE.","eng"],
["Kerberos","Ticket-based authentication in Active Directory. Clock skew over 5 minutes breaks it by default.","eng"],
["Passwordless and FIDO2","Public-key authentication bound to the site’s origin, which resists phishing. Passkeys are FIDO2 credentials that can sync.","eng"],
["TPM","Chip that stores keys and measurements for secure and measured boot, disk encryption and device attestation.","eng"],
["HSM","Tamper-resistant hardware that generates and protects keys and performs crypto operations at scale.","eng"],
["Secure boot and measured boot","Secure boot only loads signed code; measured boot records each step in the TPM for remote attestation.","eng"],
["Endpoint hardening","Remove unneeded software, apply baselines (CIS, STIG), application control, EDR, host firewall and disk encryption.","eng"],
["OT / ICS security","Safety and availability come first. Segment with the Purdue model, monitor passively, use compensating controls.","eng"],
["Infrastructure as code security","Version control, peer review, policy as code and scanning templates before deployment.","eng"],
["SOAR and automation","Playbooks that enrich alerts and contain threats automatically, with human approval for risky steps.","eng"],
["Symmetric vs asymmetric","Symmetric (AES) is fast for bulk data; asymmetric (RSA, ECC) handles key exchange and signatures.","eng"],
["Perfect forward secrecy","Ephemeral key exchange (ECDHE) so a stolen server key can’t decrypt past sessions.","eng"],
["Post-quantum cryptography","NIST standards ML-KEM (Kyber) for key exchange and ML-DSA (Dilithium) and SLH-DSA for signatures. Plan for crypto agility.","eng"],
["Homomorphic encryption","Lets systems compute on encrypted data without decrypting it.","eng"],
["Key management","Generation, storage (HSM/KMS), rotation, escrow, revocation and destruction across the key lifecycle.","eng"],
["Certificate problems","Expired certs, name mismatch (SAN), incomplete chain, untrusted root and revoked certs are common failures.","eng"],
["Certificate pinning","An app accepts only a specific certificate or public key, which blocks interception but complicates rotation.","eng"],
["Threat hunting","Hypothesis-driven search for attackers that evaded detection, using telemetry such as EDR, DNS and proxy logs.","ops"],
["Detection engineering","Writing, testing and tuning detection rules (Sigma, YARA) mapped to ATT&CK, measured by coverage and false positives.","ops"],
["UEBA","Baselines of normal behavior per user and device to flag anomalies like impossible travel or unusual data access.","ops"],
["Attack surface management","Continuous discovery of exposed assets, including shadow IT, forgotten subdomains and cloud resources.","ops"],
["Vulnerability prioritization","Combine CVSS with exploitability (EPSS, CISA KEV), asset criticality and exposure.","ops"],
["Incident response","Preparation, detection and analysis, containment, eradication, recovery and lessons learned.","ops"],
["Digital forensics","Order of volatility, chain of custody, hashing images, write blockers, and timeline analysis.","ops"],
["Threat intelligence","Strategic, operational and tactical intelligence; STIX/TAXII sharing; TLP labels for handling.","ops"],
["Deception technology","Honeypots, honeytokens and canary files that create high-fidelity alerts when touched.","ops"],
["Indicators of compromise","Artifacts such as hashes, IPs, domains and registry keys that show a system was compromised.","ops"]
];

const P=[
{id:"o-ir",d:"ops",t:"Incident response lifecycle",type:"order",p:"Put the incident response phases in order.",items:["Preparation","Detection and analysis","Containment","Eradication","Recovery","Lessons learned"],e:"Contain before you eradicate, and recover only once the root cause is gone. Lessons learned feed back into preparation."},
{id:"o-pki",d:"eng",t:"Certificate issuance",type:"order",p:"Put the steps to get and deploy a server certificate in order.",items:["Generate a key pair on the server or in an HSM","Create a certificate signing request (CSR)","The CA validates the request","The CA signs and issues the certificate","Install the certificate with its intermediate chain","Monitor expiry and renew or revoke as needed"],e:"The private key never leaves its protected store. Installing the intermediate chain avoids ‘incomplete chain’ errors."},
{id:"m-crypto",d:"eng",t:"Pick the cryptography",type:"match",p:"Match each requirement to the best choice.",opts:["AES-256-GCM","ECDHE","ECDSA or Ed25519","SHA-256 with HMAC","Argon2 or bcrypt","ML-KEM","Homomorphic encryption","HSM"],rows:[["Encrypt large amounts of data with integrity",0],["Key exchange with perfect forward secrecy",1],["Digitally sign software releases",2],["Verify a message wasn’t altered using a shared secret",3],["Store user passwords",4],["Key exchange that resists future quantum computers",5],["Let a cloud service compute on data without decrypting it",6],["Protect a CA’s root signing key",7]],e:"Match the tool to the job: authenticated encryption, ephemeral key exchange, signatures, keyed hashes, slow password hashing, post-quantum KEMs, computing on ciphertext and hardware key protection."},
{id:"m-frame",d:"grc",t:"Frameworks and laws",type:"match",p:"Match each situation to the framework, law or report that applies.",opts:["PCI DSS","HIPAA","GDPR","SOC 2 Type II","ISO/IEC 27001","NIST CSF 2.0","CMMC","STRIDE"],rows:[["An online store processes credit cards",0],["A clinic stores patient records in the US",1],["A company processes data about EU residents",2],["A customer wants proof a SaaS vendor’s controls worked over a year",3],["A firm wants a certifiable information security management system",4],["Leadership wants a flexible framework built around Govern, Identify, Protect, Detect, Respond and Recover",5],["A defense contractor must protect controlled unclassified information",6],["Developers want to model threats to a new app design",7]],e:"Industry and data type decide which laws and standards apply. SOC 2 is an attestation report, ISO 27001 is certifiable and STRIDE is a threat modeling method."},
{id:"pl-zt",d:"arch",t:"Place the zero trust components",type:"place",p:"Match each part of this zero trust design to the right component.",opts:["Identity provider with MFA","Device posture check (MDM/EDR)","Policy engine (PDP)","Policy enforcement point (ZTNA gateway)","Microsegmentation","SIEM and UEBA","CASB","Privileged access management"],zones:[{n:"Who and what is asking",s:[{l:"A. Proves the user’s identity with phishing-resistant MFA",a:0},{l:"B. Confirms the laptop is managed, patched and running EDR",a:1}]},{n:"Decision and enforcement",s:[{l:"C. Weighs identity, device, location and risk to decide",a:2},{l:"D. Brokers the connection to one app, not the whole network",a:3},{l:"E. Stops workloads in the data center from talking unless allowed",a:4}]},{n:"Visibility and special cases",s:[{l:"F. Collects signals and flags unusual behavior",a:5},{l:"G. Controls which SaaS apps are used and what data goes to them",a:6},{l:"H. Grants admins just-in-time rights and records sessions",a:7}]}],e:"Zero trust combines strong identity, device health, a policy decision, per-app enforcement and segmentation, with monitoring feeding risk back into decisions."},
{id:"lg-sso",d:"eng",t:"Find the bad lines: SSO troubleshooting",type:"logs",flag:"Problem",p:"Users can’t sign in to a SaaS app through SAML SSO since this morning. Select every log line that explains a real problem.",lines:[
 ["IdP: user jsmith authenticated with FIDO2 key",false,"Authentication at the IdP worked."],
 ["SP: SAML response signature validation failed: certificate thumbprint does not match configured IdP certificate",true,"The IdP signing certificate was rotated but the SP still trusts the old one."],
 ["SP: Assertion NotOnOrAfter 09:02:10Z is earlier than current time 09:09:44Z",true,"Clock skew or a stale assertion: check NTP on both sides."],
 ["IdP: issued assertion for audience https://app.example.com/saml",false,"Normal issuance."],
 ["SP: Audience restriction mismatch: expected https://app.example.com/sso, got https://app.example.com/saml",true,"The entity ID or audience URI doesn’t match the SP configuration."],
 ["IdP: user jsmith attribute email=jsmith@example.com released",false,"Expected attribute release."],
 ["SP: user mapped to account jsmith@example.com",false,"Account linking worked for this user."]],
 e:"SAML failures usually come down to the signing certificate, time validity or the audience and entity IDs. Fix the trust configuration and time sync rather than weakening validation."},
{id:"fw-seg",d:"arch",t:"Segmentation rules: OT network",type:"fw",p:"A plant has an IT network (10.1.0.0/16), a DMZ historian (10.50.0.10) and an OT control network (10.99.0.0/24). Only the historian may pull data from OT over OPC UA (TCP 4840). IT users may read the historian over HTTPS. Nothing else may cross. Build the rules in order.",cols:[{n:"Action",o:["ALLOW","DENY"]},{n:"Source",o:["ANY","10.1.0.0/16","10.50.0.10","10.99.0.0/24"]},{n:"Destination",o:["ANY","10.1.0.0/16","10.50.0.10","10.99.0.0/24"]},{n:"Port",o:["ANY","443","502","4840"]}],rules:[{l:"Rule 1: historian collects from OT",a:[0,2,3,3]},{l:"Rule 2: IT reads the historian",a:[0,1,2,1]},{l:"Rule 3: nothing from IT reaches OT",a:[1,1,3,0]},{l:"Rule 4: default deny",a:[1,0,0,0]}],e:"The DMZ historian is the only bridge. IT never talks to OT directly, and Modbus (502) isn’t allowed across the boundary at all. This follows the Purdue model’s layered zones."},
{id:"cmd-ssl",d:"eng",t:"Certificates with OpenSSL",type:"cmd",p:"You’re fixing TLS on web01.example.com. Use OpenSSL for each task.",tasks:["Create a key and CSR","Inspect a certificate","Check the chain the server sends","Verify the chain"],steps:[
 {q:"Create a new 2048-bit RSA key (web01.key) and a CSR (web01.csr) in one command:",ok:["openssl req -new -newkey rsa:2048 -nodes -keyout web01.key -out web01.csr","openssl req -newkey rsa:2048 -nodes -keyout web01.key -out web01.csr","openssl req -new -newkey rsa:2048 -keyout web01.key -out web01.csr"],hint:"openssl req with -newkey",e:"-nodes leaves the key unencrypted so the web server can start unattended; protect it with file permissions or an HSM."},
 {q:"Show the details (subject, SANs, dates) of web01.crt:",ok:["openssl x509 -in web01.crt -text -noout","openssl x509 -noout -text -in web01.crt"],hint:"x509 with -text",e:"Check the SAN list and the validity dates first when users report name mismatch or expiry errors."},
 {q:"Connect to web01.example.com on 443 and show the certificate chain it sends:",ok:["openssl s_client -connect web01.example.com:443 -showcerts","openssl s_client -showcerts -connect web01.example.com:443","openssl s_client -connect web01.example.com:443 -servername web01.example.com -showcerts"],hint:"s_client",e:"If only the leaf certificate appears, the intermediate is missing, which breaks some clients."},
 {q:"Verify web01.crt against the CA bundle chain.pem:",ok:["openssl verify -CAfile chain.pem web01.crt"],hint:"openssl verify",e:"A successful verify prints OK. Errors point to a missing intermediate, wrong root or expired certificate."}]}
];

const DG=[
{id:"zt",d:"arch",t:"Zero trust architecture",s:"",h:()=>flow([["Subject","User + device"],["PEP","ZTNA gateway"],["PDP","Policy engine + admin"],["Signals","IdP, MDM, EDR, threat intel"],["Resource","One app, least privilege"]]),k:["Every request is evaluated; trust isn’t based on network location.","The PEP enforces what the PDP decides.","Continuous monitoring can end sessions when risk changes."]},
{id:"fed",d:"eng",t:"SAML vs OIDC vs OAuth",s:"",h:()=>`<div class="scroll"><table class="htable"><thead><tr><th></th><th>SAML 2.0</th><th>OIDC</th><th>OAuth 2.0</th></tr></thead><tbody>${[["Purpose","Web SSO","Authentication","Authorization"],["Token","XML assertion","ID token (JWT)","Access token"],["Typical use","Enterprise SaaS","Modern web and mobile","API access"],["Key checks","Signature, audience, time","Signature, iss, aud, nonce","Scopes, expiry, audience"]].map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join('')}</tbody></table></div>`,k:["OAuth alone doesn’t prove identity; OIDC adds that.","Use the authorization code flow with PKCE for public clients.","Most SSO breaks are certificate, clock or audience mismatches."]},
{id:"risk",d:"grc",t:"Quantitative risk",s:"",h:()=>flow([["Asset value (AV)","$ value"],["Exposure factor (EF)","% lost per event"],["SLE","AV × EF"],["ARO","Events per year"],["ALE","SLE × ARO"]]),k:["A control is worth it if it costs less per year than the ALE it removes.","Qualitative methods use likelihood × impact scales instead.","Residual risk must be accepted by an owner."]},
{id:"stride",d:"grc",t:"STRIDE threat model",s:"",h:()=>`<div class="tactics">${[["Spoofing","Authentication"],["Tampering","Integrity"],["Repudiation","Non-repudiation, logging"],["Information disclosure","Confidentiality"],["Denial of service","Availability"],["Elevation of privilege","Authorization"]].map(([a,b])=>`<div><b>${a}</b>Violates: ${b}</div>`).join('')}</div>`,k:["Apply STRIDE to each element of a data flow diagram.","PASTA is a risk-centric, seven-stage method.","Attack trees break a goal into the ways it can be achieved."]},
{id:"devsecops",d:"arch",t:"Secure pipeline",s:"",h:()=>flow([["Plan","Threat model"],["Code","SAST, secrets scan"],["Build","SCA, SBOM, signing"],["Test","DAST, IaC scan"],["Deploy","Policy gates, admission control"],["Run","Monitoring, runtime protection"]]),k:["Shift left, but keep checks in production too.","Sign artifacts and verify signatures at deploy time.","Treat pipeline credentials as crown jewels."]},
{id:"crypto",d:"eng",t:"Cryptography choices",s:"",h:()=>`<div class="scroll"><table class="htable"><thead><tr><th>Need</th><th>Use</th><th>Avoid</th></tr></thead><tbody>${[["Bulk encryption","AES-GCM, ChaCha20-Poly1305","DES, 3DES, RC4"],["Key exchange","ECDHE (PFS), ML-KEM hybrid","Static RSA key exchange"],["Signatures","ECDSA, Ed25519, ML-DSA","MD5- or SHA-1-based"],["Hashing","SHA-256, SHA-3","MD5, SHA-1"],["Passwords","Argon2id, bcrypt, PBKDF2","Plain or unsalted hashes"],["Transport","TLS 1.3 / 1.2","SSL, TLS 1.0, 1.1"]].map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table></div>`,k:["Crypto agility lets you swap algorithms without redesigning systems.","Harvest-now, decrypt-later attacks drive early PQC adoption.","Keys need a full lifecycle: generate, store, rotate, revoke, destroy."]},
{id:"purdue",d:"eng",t:"Purdue model for OT",s:"",h:()=>`<div class="tactics">${[["Level 4–5","Enterprise IT and internet"],["Level 3.5","Industrial DMZ: historian, jump hosts, patch servers"],["Level 3","Site operations"],["Level 2","Supervisory control: HMI, SCADA"],["Level 1","Controllers: PLCs, RTUs"],["Level 0","Physical process: sensors, actuators"]].map(([a,b])=>`<div><b>${a}</b>${b}</div>`).join('')}</div>`,k:["No direct traffic between IT and the control levels; go through the DMZ.","Availability and safety outrank confidentiality in OT.","Prefer passive monitoring; active scans can stop processes."]},
{id:"ir",d:"ops",t:"Incident response and forensics",s:"",h:()=>flow([["Prepare","Plans, tools, playbooks"],["Detect","Validate, scope, severity"],["Contain","Isolate, preserve evidence"],["Eradicate","Remove footholds"],["Recover","Restore, monitor"],["Learn","Root cause, improvements"]]),k:["Order of volatility: CPU/cache, RAM, disk, logs, archives.","Hash evidence and keep chain of custody.","Coordinate eradication so the attacker can’t adapt mid-cleanup."]}
];
function flow(a){return `<div class="flow">${a.map(([t,s])=>`<div><b>${t}</b><span>${s}</span></div>`).join('<div class="ar" aria-hidden="true">→</div>')}</div>`}

const X=[["SecurityX CAS-005 format","Up to 90 questions in 165 minutes, multiple choice plus performance-based. Scored pass/fail only, with no scaled score.","grc"]];
const C=[...G,...X].map(g=>({id:g[0],f:g[0],b:g[1],d:g[2]}));

const L=[
["https://www.comptia.org/en-za/certifications/securityx/","CompTIA SecurityX page","Official exam details for CAS-005 and the objectives download. Print the objectives and use them as your checklist.","Official CompTIA","Free"],
["https://www.cybrary.it/course/comptia-cas-005-securityx-formerly-casp","Cybrary SecurityX CAS-005","Course and practice test built for CAS-005. Requires a Cybrary subscription for full access.","Video courses","Paid"],
["https://www.packtpub.com/en-ic/product/comptia-securityx-cas-005-certification-guide-9781836640974","SecurityX CAS-005 Certification Guide, 2nd ed. (Packt)","Mark Birch’s guide to the full CAS-005 objectives, with online practice resources.","Books","Paid"],
["https://trainingcamp.com/securityx-practice-test/","Training Camp practice test","Free 25- or 50-question CAS-005 test with explanations for every choice. Asks for your name and phone first.","Practice tests","Free"],
["https://flashgenius.net/sample-tests/securityx","FlashGenius SecurityX samples","Free 10-question mixed test and domain drills for CAS-005; the full bank is paid.","Practice tests","Free sample"],
["https://www.crucialexams.com/exams/comptia/securityx/cas-005/practice-tests-practice-questions","Crucial Exams CAS-005","Free configurable demo test by domain and objective; the full bank is paid.","Practice tests","Free sample"],
["https://www.udemy.com/course/comptia-securityx-cas-005-6-practice-exams/","Dion Training 6 practice exams (Udemy)","Six timed, full-length CAS-005 exams with feedback on every question.","Practice tests","Paid"],
["https://www.measureup.com/comptia-securityx-cas-005-practice-test.html","MeasureUp CAS-005 practice test","228 questions with practice and certification modes.","Practice tests","Paid"]
];
const LCAT=["Official CompTIA","Video courses","Books","Practice tests"];
