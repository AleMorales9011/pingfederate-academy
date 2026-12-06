/* Rex Academy — one progressive PingFederate study track.
   Overlay preserves original lesson engines, existing progress keys, and saved assessments.
   New setup lessons simulate administrative decisions; they do not perform live configuration.
*/
(function(){
'use strict';
const PF='PFP-001';
const qs=()=>certBy(PF);
const allObjectives=()=>certObjectives(PF);
const e=v=>safe(String(v??''));
const SETUP=[
 {id:'plan',title:'Plan your PingFederate environment',what:'Before installing PingFederate, decide what it must do and who will use it.',why:'The required roles, license, capacity, and network rules depend on your use case.',steps:['List the apps and partners that need SSO or OAuth.','Check the supported Java, operating system, and hardware requirements for your exact PingFederate release.','Plan a safe non-production environment and get the software and license from an authorized source.'],trap:'Do not copy a production design without checking the current release requirements.',scenario:'A team wants to install PingFederate on an untested server. What comes first?',choices:['Verify the release requirements and plan the deployment.','Create a SAML partner connection before the software exists.','Copy production secrets to make the test server match.'],correct:0,source:'https://docs.pingidentity.com/pingfederate/13.0/installing_and_uninstalling_pingfederate/pf_system_requirements.html'},
 {id:'topology',title:'Choose a node and network design',what:'An admin console node manages configuration. Runtime engine nodes serve authentication traffic in a cluster.',why:'This separates administration from runtime and helps scale or protect access.',steps:['Choose one-instance training or a console-plus-engine design.','Plan DNS, TLS, firewall rules, runtime and administrative access.','Check the documented port list and avoid port collisions.'],trap:'An admin port should not be publicly exposed just because the runtime endpoint is public.',scenario:'A clustered design is planned. What does the admin node primarily do?',choices:['Serve the main authentication traffic directly as the only engine.','Manage settings that can be replicated to engine nodes.','Remove the need for runtime engine configuration and replication.'],correct:1,source:'https://docs.pingidentity.com/pingfederate/13.0/server_clustering_guide/pf_deploying_cluster_servers.html'},
 {id:'install',title:'Install the PingFederate package',what:'Installation places PingFederate files and scripts on your host.',why:'A supported, repeatable installation makes troubleshooting and upgrades easier.',steps:['Download the authorized package for your supported platform.','Follow Ping installation steps; use a separate installation directory for each instance.','Record the installed version, directory, owner, and service configuration.'],trap:'Do not run two instances from the same install directory.',scenario:'Two PingFederate instances need to run on one host. Which setup is best?',choices:['Give each instance its own installation directory and settings.','Make both instances share the same installation folder.','Reuse a shared directory but only change each listener port.'],correct:0,source:'https://docs.pingidentity.com/pingfederate/13.0/installing_and_uninstalling_pingfederate/pf_installing_pf.html'},
 {id:'startup',title:'Start the server and inspect settings',what:'PingFederate has startup scripts and server properties that control ports and runtime behavior.',why:'Knowing where it starts lets you isolate process and connection failures.',steps:['Review the deployment-specific run.properties settings before startup.','Start the server using the supported platform procedure, such as run.sh on Linux.','Check process status, server log messages, and the administrative console endpoint.'],trap:'Some run.properties changes are local to each node and are not part of cluster replication.',scenario:'Two local instances compete for a port. What should you check?',choices:['The SAML NameID policy first.','Whether both use conflicting listener settings in run.properties.','Only the user attributes in the LDAP directory.'],correct:1,source:'https://docs.pingidentity.com/pingfederate/13.0/administrators_reference_guide/pf_config_pf_propert.html'},
 {id:'wizard',title:'Complete the first setup wizard',what:'The first-use wizard configures the initial server roles and administration settings.',why:'It prepares the instance before you build real identity connections.',steps:['Open the administrative console through its protected address.','Complete the initial setup wizard and the required agreement, license, and role selections.','Save the settings, sign in as the authorized administrator, and verify access.'],trap:'If the wizard returns at each visit, first verify that the setup was completed.',scenario:'The initial setup wizard keeps appearing. Which check best fits?',choices:['Review whether initial setup was completed and saved.','Restart the runtime engine without checking setup status.','Change all client grant settings before finishing setup.'],correct:0,source:'https://docs.pingidentity.com/pingfederate/13.0/getting_started_with_pingfederate/pf_setting_up_pf.html'},
 {id:'tls',title:'Protect HTTPS and signing keys',what:'TLS protects the connection. Signing certificates help partners verify messages.',why:'A browser connection and a signed SAML assertion solve different trust problems.',steps:['Use a trusted certificate for the appropriate HTTPS endpoint.','Configure and share signing-verification metadata with your federation partner.','Plan certificate expiry monitoring and a coordinated rotation before renewal.'],trap:'Replacing an HTTPS server certificate does not automatically update a partner’s SAML trust certificate.',scenario:'SAML signature validation fails after a key change. What do you compare?',choices:['The browser-facing HTTPS server certificate only.','The OAuth client JWKS registration.','The signing key and verification certificate trusted by the partner.'],correct:2,source:'https://docs.pingidentity.com/pingfederate/13.0/administrators_reference_guide/help_idpprotocolsettingstasklet_idpsignaturepolicystate.html'},
 {id:'ldap',title:'Connect an LDAP user store',what:'A data store lets PingFederate find the user information required by a flow.',why:'Identity data and password checking are related, but not always the same step.',steps:['Define a data store connection to the approved directory.','Verify network access, connection security, service account permissions, and search base.','Test the lookup and map only the attributes your integration needs.'],trap:'A directory connection alone does not prove that the intended login policy authenticates users.',scenario:'A lookup returns zero users even when the user exists. Which setting is relevant?',choices:['The LDAP search base and filter.','The SAML subject attribute contract.','The authentication adapter contract mapping.'],correct:0,source:'https://docs.pingidentity.com/pingfederate/13.0/administrators_reference_guide/pf_config_oauth_use_cases.html'},
 {id:'adapter',title:'Configure an authentication adapter',what:'An IdP adapter connects PingFederate to the way users prove who they are.',why:'The adapter handles authentication and can make user attributes available to later steps.',steps:['Choose the required adapter type for your sign-in method.','Configure its supporting checker, directory, and attribute contract as needed.','Test success and failure without logging passwords or OTPs.'],trap:'An adapter contract, an authentication policy, and a data store are separate pieces.',scenario:'What is the primary job of an IdP adapter?',choices:['Choose a web app’s colors.','Connect PingFederate to a user authentication method.','Replicate settings to a runtime node.'],correct:1,source:'https://docs.pingidentity.com/pingfederate/13.0/administrators_reference_guide/pf_configuring_x509_certificate_idp_adapter.html'},
 {id:'policy',title:'Connect the authentication policy',what:'An authentication policy decides which authentication steps users must complete.',why:'Different users or apps may need different factors or sign-in paths.',steps:['Define the authentication policy contract for information downstream needs.','Build the policy tree using the right adapters, selectors, and MFA steps.','Map the contract values and test the intended branches.'],trap:'A valid adapter alone cannot guarantee it is used by the application’s policy.',scenario:'An adapter exists but the app still bypasses its MFA step. What should you inspect?',choices:['The authentication policy path and mappings.','The OAuth client grant settings.','The LDAP connection trust settings only.'],correct:0,source:'https://docs.pingidentity.com/pingfederate/13.0/administrators_reference_guide/pf_config_sp_auth_policies_for_users_from_mulitple_idps.html'},
 {id:'saml',title:'Create a SAML connection',what:'A SAML SP connection defines how PingFederate and an application trust each other.',why:'Wrong entity IDs, ACS URLs, and signature rules can prevent SSO.',steps:['Collect trusted SP metadata, entity ID, ACS URL, and required binding.','Create an SP connection in PingFederate and configure the SSO profile and signature policy.','Map the required attributes and exchange trusted metadata with the SP.'],trap:'The ACS URL is where the SAML response is delivered; it is not the IdP login URL.',scenario:'The SP rejects a response sent to an unexpected ACS URL. What is the likely fix?',choices:['Disable all certificate verification.','Verify the ACS endpoint registered in the SP connection.','Change the SAML NameID without checking the endpoint.'],correct:1,source:'https://docs.pingidentity.com/solution-guides/workforce_use_cases/htg_config_saml_app.html'},
 {id:'attributes',title:'Map SAML claims and user identity',what:'Attribute mapping decides which user values are placed in the SAML message.',why:'The partner needs a stable identifier and any agreed attributes.',steps:['Read the SP attribute contract and NameID requirements.','Choose a trusted source for each outgoing attribute.','Test an assertion with redacted user data and check the SP requirements.'],trap:'Do not confuse a user lookup with an attribute sent to the SP.',scenario:'The SP cannot match an authenticated user to an account. What should you compare?',choices:['The certificate file size alone.','The JVM maximum heap only.','The expected NameID or subject attribute and actual outgoing value.'],correct:2,source:'https://docs.pingidentity.com/solution-guides/workforce_use_cases/htg_config_saml_app.html'},
 {id:'oauth',title:'Enable the OAuth authorization server',what:'OAuth lets a client obtain tokens for approved access to an API.',why:'Access tokens allow protected APIs to make an authorization decision without receiving the user password.',steps:['Review Authorization Server Settings and choose required grant flows.','Set scope definitions and configure an appropriate Access Token Manager.','Map user or client context as required by your flow.'],trap:'OAuth scopes describe requested access; they do not prove the user identity by themselves.',scenario:'Where do you define common OAuth scopes in PingFederate?',choices:['Cluster Management only.','Scope Management under OAuth settings.','SAML IdP signing-certificate upload.'],correct:1,source:'https://docs.pingidentity.com/pingfederate/13.0/administrators_reference_guide/pf_config_oauth_use_cases.html'},
 {id:'oidc',title:'Register an OIDC application',what:'OIDC adds a standard sign-in identity layer on top of OAuth 2.0.',why:'The app can validate the user sign-in using an ID token and agreed claims.',steps:['Create an OAuth/OIDC client with the correct redirect URI and approved grant types.','Configure OIDC policy and scopes; choose Authorization Code with PKCE when appropriate.','Test authorization, callback, code exchange, ID-token validation, and logout.'],trap:'An ID token is not the access token that an API should accept as authorization.',scenario:'An OIDC browser app fails with invalid redirect URI. What do you check first?',choices:['The URI registered for the OAuth/OIDC client.','LDAP group name length.','How many engine nodes have replicas.'],correct:0,source:'https://docs.pingidentity.com/solution-guides/customer_use_cases/htg_oidc_app_setup_pf.html'},
 {id:'flow-test',title:'Test the full sign-in flow',what:'End-to-end testing follows the browser, PingFederate, and application through the complete request.',why:'A successful password check alone does not prove SAML, OIDC, token, or application access is correct.',steps:['Start from the application and capture the sequence with secrets redacted.','Check redirects, trust validation, attributes, session and token claims.','Test expired credentials, wrong audience, invalid ACS/redirect values, and denied access.'],trap:'Do not call a connection healthy just because the login form appeared.',scenario:'A user signs in, then the app rejects their token. Which layer needs investigation?',choices:['Only the initial password validator response.','Token validation rules and claim expectations at the receiving app.','Only the SAML signing settings on the IdP.'],correct:1,source:'https://docs.pingidentity.com/pingfederate/13.0/administrators_reference_guide/pf_verifying_your_setup.html'},
 {id:'replicate',title:'Deploy and replicate a cluster change',what:'Cluster replication sends settings from the administrative console node to engine nodes.',why:'Without replication, the live engines may keep outdated configuration.',steps:['Save and validate changes on the administrative node.','Open System → Server → Cluster Management and replicate settings to engine nodes.','Verify engine status and retest through the runtime endpoint.'],trap:'Not every local file setting, including run.properties, is replicated automatically.',scenario:'The admin console has a new SP connection, but engine nodes still use the old settings. What next?',choices:['Edit the application UI.','Delete all user accounts.','Replicate configuration to the engine nodes and verify the result.'],correct:2,source:'https://docs.pingidentity.com/pingfederate/13.0/administrators_reference_guide/pf_replicat_config.html'},
 {id:'recover',title:'Plan backup, upgrades, and rollback',what:'Operations means keeping configuration recoverable and applying supported releases safely.',why:'Identity outages can block access to many applications at once.',steps:['Document current versions, certificates, keys, external dependencies and backups securely.','Test a supported upgrade in a non-production environment and record the rollback plan.','Monitor logs, certificates, health and login outcomes after each change.'],trap:'Do not assume rolling back a binary also reverses data, secrets, or schema changes.',scenario:'Before a production upgrade, what reduces recovery risk most?',choices:['Make changes without recording the installed version.','Test backup restoration and a supported rollback plan.','Turn off all logs and alerts.'],correct:1,source:'https://docs.pingidentity.com/pingfederate/13.0/installing_and_uninstalling_pingfederate/pf_installing_uninstalling_pf.html'}
];
const baseState=()=>{state.pfPath ||= {setupCompleted:[],setupMisses:{},setupActive:null,daily:{lastShown:'',items:[],index:0,selected:[],checked:false,answers:{},weak:{},lastReviewed:{},history:[]},music:false,sounds:true,calendarOffset:0};const p=state.pfPath;p.setupCompleted ||= [];p.setupMisses ||= {};p.daily ||= {};p.daily.items ||= [];p.daily.answers ||= {};p.daily.weak ||= {};p.daily.lastReviewed ||= {};p.daily.history ||= [];if(typeof p.music!=='boolean')p.music=false;if(typeof p.sounds!=='boolean')p.sounds=typeof rexSoundEnabled==='boolean'?rexSoundEnabled:true;return p};
const courseStages=[
 {id:'foundation',name:'01 · PingFederate fundamentals',summary:'Meet the service, compare concepts, understand key components and common mistakes.',total:12},
 {id:'setup',name:'02 · Install, deploy and configure',summary:'Work from server prerequisites to SSO, OIDC, clustering, recovery and tests.',total:SETUP.length},
 {id:'studio',name:'03 · Technical learning studios',summary:'Build understanding of protocol flows before touching settings.',total:PF_STUDIOS.length},
 {id:'console',name:'04 · Configuration console',summary:'Repair six simulated SAML, OAuth, LDAP, MFA, key and cluster configurations.',total:PF_SIM_MISSIONS.length},
 {id:'forensics',name:'05 · Investigate incidents',summary:'Read synthetic evidence and diagnose real classes of integration errors.',total:PF_FORENSICS.length},
 {id:'cert',name:'06 · Certification study missions',summary:'Learn each objective, then recall all 222 original certification questions.',total:qs().length},
 {id:'labs',name:'07 · Final field labs',summary:'Solve twelve scenario cases and show you can apply the earlier lessons.',total:PF_LABS.length}
];
function progress(id){const p=baseState();switch(id){
 case 'foundation':return Object.keys(state.serviceFoundations?.[PF]?.completed||{}).length;
 case 'setup':return p.setupCompleted.length;
 case 'studio':return PF_STUDIOS.filter(x=>state.pfStudio?.[x.id]?.mastered).length;
 case 'console':return PF_SIM_MISSIONS.filter(x=>state.pfConsole?.[x.id]?.mastered).length;
 case 'forensics':return PF_FORENSICS.filter(x=>state.pfForensics?.[x.id]?.mastered).length;
 case 'cert':return qs().filter(x=>state.rxRoadmaps?.[PF]?.answers?.[x.id]).length;
 case 'labs':return PF_LABS.filter(x=>(state.pfLabs?.[x.id]?.best||0)>=2).length;
 default:return 0;
}}
function currentStage(){return courseStages.find(x=>progress(x.id)<x.total)||null;}
function allComplete(){return !currentStage()}
function canMock(){if(!allComplete())return false;const last=(state.certHistory||[]).filter(x=>x.track===PF&&x.mode==='mock').at(-1);if(!last)return true;const his=baseState().daily.history||[];return his.some(h=>h.at>last.completedAt&&new Date(h.at).toDateString()!==new Date(last.completedAt).toDateString());}
function reportHTML(){const report=(state.certHistory||[]).filter(x=>x.track===PF&&x.mode==='mock').at(-1);if(!report)return courseHTML();const bad=(report.results||[]).filter(x=>!x.correct);const obj={};for(const x of bad)obj[x.objective]=(obj[x.objective]||0)+1;const ranked=Object.entries(obj).sort((a,b)=>b[1]-a[1]).slice(0,6);
 return `<div class="pfx-app pfx-focus"><div class="pfx-narrow"><button class="pfx-back" data-pfx="home">← Your study track</button><div class="pfx-card pfx-report"><div class="pfx-daily-head"><div class="pfx-daily-rex">${rexMascot('rex_mentor')}</div><div><span class="pfx-kicker">YOUR FULL MOCK REPORT</span><h1>${report.score}%</h1><p>${report.right} / ${report.total} correct · ${bad.length} to revisit</p></div></div><h2>What should you study next?</h2><p>Rex will prioritize the missed questions and their related concepts in your next daily review, then revisit high-priority older material.</p><div class="pfx-action-list">${ranked.length?ranked.map(([obj,count])=>`<div><b>${count}</b><span>${e(PF_OBJECTIVES[obj]||obj)} · ${count} missed</span></div>`).join(''):'<div><b>✓</b><span>No missed questions in this mock. Keep reviewing important older topics.</span></div>'}</div><div class="pfx-note">Practice scores are not validated predictions of the real PFP-001 exam. Detailed setup and production work should be checked against official documentation.</div><div class="pfx-actions pfx-report-actions"><button class="btn btn-outline" data-pfx="evidence">Readiness evidence</button><button class="btn btn-primary" data-pfx="home">Return to course</button></div></div></div></div>`;
}


function evidenceHTML(){const history=(state.certHistory||[]).filter(x=>x.track===PF&&x.mode==='mock'),last=history.at(-1);if(!last)return courseHTML();
 const weak=Object.entries(baseState().daily.weak||{}).filter(([,n])=>n>0).length;
 const recent=history.slice(-3).map(x=>x.score+'%').join(' · ');
 return `<div class="pfx-app pfx-focus"><div class="pfx-narrow"><button class="pfx-back" data-pfx="results">← Mock report</button><div class="pfx-card"><span class="pfx-kicker">READINESS EVIDENCE · UNLOCKED AFTER FIRST MOCK</span><h2>What has your training actually shown?</h2><p>These are results from your own study sessions. They are not validated predictions of your certification score.</p><div class="pfx-action-list">${courseStages.map(stage=>`<div><b>✓</b><span>${e(stage.name)} — ${progress(stage.id)}/${stage.total} completed</span></div>`).join('')}<div><b>${history.length}</b><span>Full timed mock${history.length===1?'':'s'} completed. Recent scores: ${e(recent)}.</span></div><div><b>${weak}</b><span>Question keys still needing daily recall reinforcement.</span></div></div><div class="pfx-note">The original question bank is independent, so even strong app results cannot prove readiness for Ping's private exam. Verify current specifications and practice in an authorized PingFederate test system.</div><div class="pfx-actions"><button class="btn btn-primary" data-pfx="home">Back to course</button></div></div></div></div>`;
}

function stageLabel(id){return courseStages.find(x=>x.id===id)?.name||'Study path'}
function launchStage(){const stage=currentStage();if(!stage){if(state.certActive?.mode==='mock'){certResume();return}route='pf-path';render();return;}
  if(stage.id==='foundation'){
    route='sv-home';certTrack=PF;render();const button=document.querySelector('[data-sv-action="continue"]');if(button)button.click();return;
  }
  if(stage.id==='setup'){
    const p=baseState(),next=SETUP.findIndex(x=>!p.setupCompleted.includes(x.id));if(!p.setupActive || p.setupCompleted.includes(SETUP[p.setupActive.index]?.id))p.setupActive={index:Math.max(0,next),screen:0,selected:null,checked:false};route='pf-setup';save();render();return;
  }
  if(stage.id==='studio'){
    route='pf-studios';render();const next=PF_STUDIOS.find(x=>!state.pfStudio?.[x.id]?.mastered);document.querySelector(`[data-learn-action="start-studio"][data-id="${next?.id}"]`)?.click();return;
  }
  if(stage.id==='console'){
    route='pf-console-list';render();const next=PF_SIM_MISSIONS.find(x=>!state.pfConsole?.[x.id]?.mastered);document.querySelector(`[data-learn-action="open-console"][data-id="${next?.id}"]`)?.click();return;
  }
  if(stage.id==='forensics'){
    route='pf-forensics';render();const next=PF_FORENSICS.find(x=>!state.pfForensics?.[x.id]?.mastered);document.querySelector(`[data-learn-action="open-case"][data-id="${next?.id}"]`)?.click();return;
  }
  if(stage.id==='cert'){
    certTrack=PF;route='cert-detail';render();document.querySelector('[data-rr-action="launch"]')?.click();return;
  }
  if(stage.id==='labs'){
    route='pf-labs';render();const next=PF_LABS.find(x=>(state.pfLabs?.[x.id]?.best||0)<2);const btn=document.querySelector(`[data-pf-action="start"][data-id="${next?.id}"]`)||document.querySelector(`[data-pf-action="open"][data-id="${next?.id}"]`);if(btn)btn.click();return;
  }
}
function resetView(){const d=baseState().daily;route=d.items.length&&d.index<d.items.length?'pf-daily':'pf-path';render();window.scrollTo(0,0)}
const importantObjectives=['4.01','4.02','4.03','4.04','4.05','5.01','5.02','5.03','6.01','6.02','6.03','3.01','3.02','3.03','2.02','1.02'];
function keyPriority(q){const o=q.objective||'';const j=importantObjectives.findIndex(x=>o===x);return j<0?40+Number(o.split('.')[0]||0):j;}
function dailyCandidates(){
 const p=baseState(),d=p.daily,now=Date.now();let arr=[];
 const roadmap=state.rxRoadmaps?.[PF]?.answers||{};
 const latestMock=(state.certHistory||[]).filter(x=>x.track===PF&&x.mode==='mock').at(-1);
 const mockFails=new Set((latestMock?.results||[]).filter(x=>!x.correct).map(x=>x.id));
 const all=qs();
 for(const q of all){const fromRoadmap=roadmap[q.id],stat=state.certStats?.[q.id],weak=d.weak[q.id]||0,hasSeen=!!fromRoadmap||!!stat;
    if(!hasSeen&&!mockFails.has(q.id))continue;
    const fail=mockFails.has(q.id)||!!state.rxRoadmaps?.[PF]?.missed?.[q.id]||!!fromRoadmap&&!fromRoadmap.correct||(stat?.wrong||0)>(stat?.right||0)||weak>0;
    const reviewed=d.lastReviewed[q.id]||0;
    arr.push({key:'exam:'+q.id,type:'exam',id:q.id,fail,score:(mockFails.has(q.id)?800:0)+(fail?350:0)+(weak*90)+(stat?.wrong||0)*25-keyPriority(q)*2+(Math.min(30,(now-reviewed)/86400000)||30),last:reviewed});
 }
 // Foundation questions are also certification-relevant; use only lessons already completed.
 const foundation=window.PF_FOUNDATIONS[PF].lessons,record=state.serviceFoundations?.[PF]||{},done=record.completed||{};
 for(let i=0;i<foundation.length;i++){const l=foundation[i];if(!done[l.id])continue;
  for(let t=0;t<3;t++){const key=l.id+'|'+t;const a=record.answers?.[key];const reviewed=d.lastReviewed['basic:'+key]||0;
  const fail=a?.firstCorrect===false||(d.weak['basic:'+key]||0)>0;
  arr.push({key:'basic:'+key,id:key,type:'basic',fail,score:(fail?350:0)+(d.weak['basic:'+key]||0)*90+(20-i)*2+Math.min(30,(now-reviewed)/86400000||30),last:reviewed});
  }
 }
 for(const l of SETUP){if(!p.setupCompleted.includes(l.id))continue;const weak=Math.max(0,p.setupMisses[l.id]||0,d.weak['setup:'+l.id]||0);const reviewed=d.lastReviewed['setup:'+l.id]||0;
 if(weak>0)arr.push({key:'setup:'+l.id,id:l.id,type:'setup',fail:true,score:450+weak*70+Math.min(30,(now-reviewed)/86400000||30),last:reviewed});
 }
 return arr.sort((a,b)=>Number(b.fail)-Number(a.fail)||b.score-a.score||a.last-b.last||a.key.localeCompare(b.key));
}
function buildDaily(){const p=baseState(),d=p.daily,day=today();if(d.lastShown===day)return false;const picks=dailyCandidates().slice(0,5);
 if(!picks.length){d.lastShown=day;save();return false;}
 d.items=picks.map(x=>x.key);d.index=0;d.selected=[];d.checked=false;d.answers={};d.lastShown=day;save();route='pf-daily';return true;
}
function dailyQuestion(key){const p=baseState();if(key.startsWith('setup:')){const l=SETUP.find(x=>x.id===key.slice(6));if(!l)return null;return {key,prompt:l.scenario,options:l.choices,answer:[l.correct],why:l.why+' '+l.trap,multi:false,objective:'Deployment & configuration'};}if(key.startsWith('exam:')){const q=certLookup[key.slice(5)];if(!q)return null;return {key,prompt:q.prompt,options:q.options,answer:q.answer,why:q.why,multi:q.multi||q.answer.length>1,objective:q.objective};}
 const parts=key.slice(6).split('|'),l=window.PF_FOUNDATIONS[PF].lessons.find(x=>x.id===parts[0]),t=Number(parts[1]);if(!l)return null;
 const pool=window.PF_FOUNDATIONS[PF].lessons.filter(x=>x.id!==l.id&&x.level===l.level);
 const opts=pool.length>=2?pool:window.PF_FOUNDATIONS[PF].lessons.filter(x=>x.id!==l.id);
 const field=['what','why','how'][t];const choices=[l[field],...opts.slice(0,2).map(x=>x[field])];const rotate=(l.id.length+t*11)%3;
 const shuffled=choices.map((_,i)=>choices[(i+rotate)%3]);return {key,prompt:[`Which statement describes ${l.title}?`,`Why is ${l.title} useful?`,`What should an admin do for ${l.title}?`][t],options:shuffled,answer:[shuffled.indexOf(choices[0])],why:[l.what,l.why,l.how][t]+' Avoid: '+l.trap,multi:false,objective:'Foundations'};
}
function dailyRecord(key,correct){const d=baseState().daily;d.lastReviewed[key]=Date.now();d.weak[key]=Math.max(0,(d.weak[key]||0)+(correct?-1:1));}
function dailyPage(){const d=baseState().daily,n=d.items.length,q=dailyQuestion(d.items[d.index]);if(!q){resetView();return '';}const chosen=d.selected||[],isRight=chosen.length===q.answer.length&&chosen.every(x=>q.answer.includes(x));
 return `<div class="pfx-app pfx-focus"><div class="pfx-narrow"><div class="pfx-line"><span>DAILY CERTIFICATION RECALL</span><b>${d.index+1}/${n}</b></div><div class="pfx-meter"><span style="width:${Math.round((d.index/n)*100)}%"></span></div><div class="pfx-daily-head"><div class="pfx-daily-rex">${rexMascot('rex_mentor')}</div><div><small>YOUR FIRST STUDY TASK TODAY</small><h1>Recall what you learned.</h1><p>Previously missed ideas come first. Otherwise, revisit important concepts from earlier lessons.</p></div></div><article class="pfx-card"><span class="pfx-kicker">${e(q.objective)} · ${q.multi?'CHOOSE ALL CORRECT ANSWERS':'CHOOSE THE BEST ANSWER'}</span><h2>${e(q.prompt)}</h2><div class="pfx-choices">${q.options.map((x,i)=>`<button class="pfx-choice ${chosen.includes(i)?'chosen':''} ${d.checked&&q.answer.includes(i)?'right':''} ${d.checked&&chosen.includes(i)&&!q.answer.includes(i)?'wrong':''}" data-pfx="daily-select" data-index="${i}" ${d.checked?'disabled':''}><span>${'ABCD'[i]}</span>${e(x)}</button>`).join('')}</div>${d.checked?`<div class="pfx-feedback ${isRight?'good':'bad'}"><b>${isRight?'Good recall.':'Review this difference.'}</b><p>${e(q.why)}</p>${!isRight?`<p><b>Best choice:</b> ${q.answer.map(i=>e(q.options[i])).join(' · ')}</p>`:''}</div>`:''}<div class="pfx-actions"><button class="btn btn-primary" data-pfx="${d.checked?'daily-next':'daily-check'}" ${!d.checked&&(chosen.length!==q.answer.length)?'disabled':''}>${d.checked?(d.index===n-1?'Finish daily review':'Next recall →'):'Check answer'}</button></div></article><div class="pfx-quote">${e(quote())}</div></div></div>`;
}
function quote(){const a=['One clear idea at a time.','Small sessions build strong skills.','Your next lesson matters.','Mistakes show what to review.','Learn it. Use it. Remember it.','Daily effort builds confidence.','Keep studying. You are improving.'];const day=(new Date()).getDate();return a[day%a.length]}
function calendarHTML(){const p=baseState();const d=new Date(),view=new Date(d.getFullYear(),d.getMonth()+Math.max(-24,Math.min(0,p.calendarOffset)),1);const month=view.toLocaleDateString('en-US',{month:'long',year:'numeric'});const cells=Array(view.getDay()).fill(0).concat(Array.from({length:new Date(view.getFullYear(),view.getMonth()+1,0).getDate()},(_,i)=>i+1));
 return `<div class="pfx-calendar"><div class="pfx-calendar-head"><strong>${month}</strong><div><button data-pfx="cal-prev" aria-label="Previous month">‹</button><button data-pfx="cal-next" ${p.calendarOffset>=0?'disabled':''} aria-label="Next month">›</button></div></div><div class="pfx-calendar-grid">${['S','M','T','W','T','F','S'].map(x=>`<span class="pfx-week">${x}</span>`).join('')}${cells.map(n=>{const key=n?`${view.getFullYear()}-${String(view.getMonth()+1).padStart(2,'0')}-${String(n).padStart(2,'0')}`:'';const studied=n&&state.studiedDays?.includes(key),todayCell=key===today();return `<span class="pfx-day ${studied?'studied':''} ${todayCell?'today':''}">${n||''}</span>`}).join('')}</div><small>Marked dates show days you studied in this browser.</small></div>`;
}
function courseHTML(){const p=baseState(),current=currentStage(),doneCount=courseStages.filter(x=>progress(x.id)===x.total).length;
 const total=courseStages.reduce((a,x)=>a+x.total,0),finished=courseStages.reduce((a,x)=>a+progress(x.id),0),percent=Math.round(finished/total*100),mocks=(state.certHistory||[]).filter(x=>x.track===PF&&x.mode==='mock');
 return `<div class="pfx-app"><div class="pfx-hero"><div class="pfx-hero-text"><span class="pfx-kicker">PINGFEDERATE · REX CERTIFICATION ACADEMY</span><h1>One path.<br><em>Real understanding.</em></h1><p>Read short lessons. Make the configuration decisions. Diagnose failures. Then take your first full mock.</p><button class="pfx-primary" data-pfx="${current?'continue':mocks.length?(canMock()?'mock':'results'):'mock'}">${current?'Continue your next lesson →':mocks.length?(canMock()?'Take your next mock exam →':'Review your mock results →'):'Start your first mock exam →'}</button></div><div class="pfx-hero-rex">${rexMascot('rex_mentor')}</div></div>
 <div class="pfx-stats"><span><b>${finished}/${total}</b> study tasks</span><span><b>${currentStreak()}</b> day streak</span><span><b>${state.xp||0}</b> XP</span></div>
 <div class="pfx-layout"><main class="pfx-main"><section class="pfx-path"><div class="pfx-path-heading"><div><span class="pfx-kicker">YOUR CONNECTED COURSE</span><h2>${current?e(stageLabel(current.id)):'Training complete — mock exam ready'}</h2></div><span>${percent}%</span></div><div class="pfx-meter"><span style="width:${percent}%"></span></div><div class="pfx-stages">${courseStages.map((s,i)=>{const n=progress(s.id),completed=n===s.total,active=current?.id===s.id;return `<article class="pfx-stage ${completed?'complete':active?'active':'locked'}"><span class="pfx-stage-index">${completed?'✓':String(i+1).padStart(2,'0')}</span><div><strong>${e(s.name)}</strong><p>${e(s.summary)}</p><small>${n}/${s.total} ${completed?'complete':active?'· currently studying':'· locked until earlier course is complete'}</small></div><span class="pfx-stage-status">${completed?'DONE':active?'NOW':'LOCKED'}</span></article>`}).join('')}<article class="pfx-stage ${current?'locked':'active'}"><span class="pfx-stage-index">8</span><div><strong>08 · Full certification mock</strong><p>70 questions in 90 minutes. Your missed answers will drive future daily practice.</p><small>${current?'Unlock after every prior course stage':'Unlocked — ready when you are'}</small></div><span class="pfx-stage-status">${current?'LOCKED':'READY'}</span></article></div></section></main>
 <aside class="pfx-aside"><div class="pfx-coach"><div class="pfx-coach-rex">${rexMascot('rex_mentor')}</div><div><span>REX STUDY COACH</span><h3>${current?'Next: '+e(stageLabel(current.id).replace(/^\d+ · /,'')):'Time to test your skills'}</h3><p>${e(quote())}</p></div></div><div class="pfx-quote-card"><span>STUDY THOUGHT</span><strong>“${e(quote())}”</strong></div>${calendarHTML()}<div class="pfx-sound-controls"><button data-pfx="music">${p.music?'♫ Music on':'♫ Turn on music'}</button><button data-pfx="sound">${p.sounds?'◖)) Sounds on':'◖)) Sounds off'}</button></div></aside></div></div>`;
}
function setupHTML(){const p=baseState(),s=p.setupActive;if(!s)return courseHTML();const lesson=SETUP[s.index];if(!lesson)return courseHTML();const first=lesson.steps,screen=s.screen,final=screen>=4;
 let body='';if(screen===0){body=`<span class="pfx-kicker">WHAT + WHY</span><h2>${e(lesson.title)}</h2><div class="pfx-bigidea">${e(lesson.what)}</div><h3>Why is this needed?</h3><p>${e(lesson.why)}</p><div class="pfx-note">Real setup is version-specific. Learn the workflow here, then verify the steps in the official Ping instructions.</div>`;}
 else if(screen===1){body=`<span class="pfx-kicker">HOW · IN PINGFEDERATE</span><h2>Follow these three actions.</h2><div class="pfx-action-list">${first.map((x,i)=>`<div><b>${i+1}</b><span>${e(x)}</span></div>`).join('')}</div>`;}
 else if(screen===2){body=`<span class="pfx-kicker">COMMON FAILURE</span><h2>What can go wrong?</h2><div class="pfx-warning">${e(lesson.trap)}</div><p>Read the situation, then choose the best answer without the notes.</p>`;}
 else if(screen===3){body=`<span class="pfx-kicker">RECALL · APPLY THE CONCEPT</span><h2>${e(lesson.scenario)}</h2><div class="pfx-choices">${lesson.choices.map((x,i)=>`<button class="pfx-choice ${s.selected===i?'chosen':''} ${s.checked&&i===lesson.correct?'right':''} ${s.checked&&s.selected===i&&i!==lesson.correct?'wrong':''}" data-pfx="setup-choice" data-index="${i}" ${s.checked?'disabled':''}><span>${'ABC'[i]}</span>${e(x)}</button>`).join('')}</div>${s.checked?`<div class="pfx-feedback ${s.selected===lesson.correct?'good':'bad'}"><b>${s.selected===lesson.correct?'Good decision.':'Study the difference.'}</b><p>${e(lesson.why)} ${e(lesson.trap)}</p><p><b>Best answer:</b> ${e(lesson.choices[lesson.correct])}</p></div>`:''}`;}
 else {const finished=p.setupCompleted.length;body=`<div class="pfx-finished">${rexMascot('rex_mentor')}<span class="pfx-kicker">SETUP LESSON COMPLETE</span><h2>${e(lesson.title)}</h2><p>${finished}/${SETUP.length} setup lessons studied.</p><strong>“${e(quote())}”</strong></div>`;}
 return `<div class="pfx-app pfx-focus"><div class="pfx-narrow"><button class="pfx-back" data-pfx="home">← Your study track</button><div class="pfx-line"><span>SETUP + DEPLOYMENT · ${s.index+1}/${SETUP.length}</span><b>STEP ${Math.min(screen+1,4)}/4</b></div><div class="pfx-meter"><span style="width:${Math.round(((s.index+Math.min(screen,4)/4)/SETUP.length)*100)}%"></span></div><article class="pfx-card">${body}<div class="pfx-actions">${screen===3&&!s.checked?`<button class="btn btn-primary" data-pfx="setup-check" ${s.selected===null?'disabled':''}>Check my decision</button>`:`<button class="btn btn-primary" data-pfx="setup-next">${screen===3?'Finish lesson →':final?'Continue course →':'Next short card →'}</button>`}</div></article><p class="pfx-doc"><a href="${e(lesson.source)}" target="_blank" rel="noopener noreferrer">Official Ping reference for this lesson ↗</a></p></div></div>`;
}
const existingRender=render;
// Replace only nav and course entry points. Preserve all underlying lesson/quiz engines.
navMarkup=function(){return `<aside class="sidebar pfx-sidebar"><div class="brand"><span class="pfx-mark">${rexMascot('rex_icon')}</span><span>REX <em>ACADEMY</em></span></div><div class="side-cap">YOUR CERTIFICATION</div><nav class="nav"><button class="nav-btn ${route==='settings'?'':'active'}" data-pfx="home">${icon('book')} Study track</button><button class="nav-btn ${route==='settings'?'active':''}" data-action="nav" data-route="settings">${icon('settings')} Settings</button></nav><div class="sidebar-bottom"><strong>One path to PFP-001</strong><small>Understand → deploy → configure → diagnose → recall → mock.</small><div class="side-progress"><span style="width:${Math.round(courseStages.reduce((a,x)=>a+progress(x.id),0)/courseStages.reduce((a,x)=>a+x.total,0)*100)}%"></span></div><small>Progress stays in this browser. Export backups in Settings.</small></div></aside>`};
mobileNav=function(){return `<nav class="mobile-nav pfx-mobile"><button class="${route==='settings'?'':'active'}" data-pfx="home">${icon('book')}<span>Study</span></button><button class="${route==='settings'?'active':''}" data-action="nav" data-route="settings">${icon('settings')}<span>Settings</span></button></nav>`};
render=function(){baseState();if(route==='pf-path'||route==='pf-setup'||route==='pf-daily'||route==='pf-report'||route==='pf-evidence'||route==='cert-results'){
 document.body.classList.toggle('rex-light',rexTheme==='light');document.body.classList.toggle('rex-dark',rexTheme!=='light');document.body.classList.add('pfx-unified');
 document.querySelector('#app').innerHTML=`${navMarkup()}<main class="main">${topbar().replace('Applied PingFederate lab','Unified certification study')}${route==='pf-path'?courseHTML():route==='pf-setup'?setupHTML():route==='pf-daily'?dailyPage():route==='pf-evidence'?evidenceHTML():reportHTML()}</main>${mobileNav()}`;
 return;
 }
 document.body.classList.add('pfx-unified');existingRender();
 if(route!=='settings'){
 const main=document.querySelector('#app main.main');if(main){main.insertAdjacentHTML('afterbegin',`<div class="pfx-course-ribbon"><button data-pfx="home">← One guided study track</button><span>${e(stageLabel(currentStage()?.id||'mock'))}</span></div>`)}
 }
};
// Allow the existing engines ONLY at their assigned stage. Block independent modes and future shortcuts.
const allowed={
 'sv-home':'foundation','sv-lesson':'foundation',
 'pf-studios':'studio','pf-studio':'studio',
 'pf-console-list':'console','pf-console':'console',
 'pf-forensics':'forensics','pf-forensic':'forensics',
 'rr-roadmap':'cert',
 'pf-labs':'labs','pf-lab':'labs'
};
const oldNavigate=navigate;
navigate=function(to){if(to==='settings'){oldNavigate(to);return}resetView()};
function bypassCheck(target){const stage=currentStage()?.id;
 if(target==='pf-readiness' || target==='cert-results')return !allComplete()&&!((state.certHistory||[]).some(x=>x.track===PF&&x.mode==='mock'));
 if(target==='cert-question')return !(allComplete() && state.certActive?.mode==='mock');
 if(target==='cert-detail')return true; // Can be used internally by curriculum launcher, never surfaced.
 return !!(allowed[target]&&allowed[target]!==stage);
}
// Block navigation to unrelated standalone practices before their handlers run.
document.documentElement.addEventListener('click',function(event){const b=event.target.closest('button,[data-rr-action],[data-sv-action],[data-pf-action],[data-learn-action]');if(!b)return;
 const stop=()=>{event.preventDefault();event.stopImmediatePropagation()};
 if(b.dataset.pfx){stop();action(b.dataset.pfx,b);return;}
 if(b.dataset.action==='nav'&&b.dataset.route!=='settings'){stop();resetView();return;}
 if(['advanced','back'].includes(b.dataset.svAction)){stop();resetView();return;}
 if(['review-missed','pick','leave'].includes(b.dataset.rrAction)){stop();resetView();return;}
 const study=currentStage()?.id;
 if(b.dataset.certAction){const a=b.dataset.certAction;
  if(a==='start' && (b.dataset.mode!=='mock'||!allComplete())){stop();resetView();return}
  if(a==='resume'&&(!allComplete()||state.certActive?.mode!=='mock')){stop();resetView();return}
  if(['objective','track'].includes(a)){stop();resetView();return}
 }
 if(b.dataset.pfAction && ['readiness','labs','track'].includes(b.dataset.pfAction)){stop();resetView();return}
 if(b.dataset.learnAction){const a=b.dataset.learnAction;
   const requested=['hub','studios','start-studio','retry-studio','console','open-console','forensics','open-case','readiness'];
   if(requested.includes(a)){
     const owner=['studios','start-studio','retry-studio'].includes(a)?'studio':['console','open-console'].includes(a)?'console':['forensics','open-case'].includes(a)?'forensics':null;
     if(!owner||owner!==study){stop();resetView();return;}
     let next=owner==='studio'?PF_STUDIOS.find(x=>!state.pfStudio?.[x.id]?.mastered)?.id:owner==='console'?PF_SIM_MISSIONS.find(x=>!state.pfConsole?.[x.id]?.mastered)?.id:PF_FORENSICS.find(x=>!state.pfForensics?.[x.id]?.mastered)?.id;
     if(['start-studio','open-console','open-case'].includes(a) && b.dataset.id!==next){stop();resetView();return;}
   }
 }
 if(b.dataset.pfAction && (b.dataset.pfAction==='start'||b.dataset.pfAction==='resume') && study!=='labs'){stop();resetView();return;}
},true);
// Original mock API can also be invoked through other buttons. Guard the actual start function.
const oldCertStart=certStart;
certStart=function(mode,objective=''){if(mode!=='mock'||!canMock()){resetView();return;}return oldCertStart(mode,objective)};
// Never show the old all-mode certification detail, practice hub, or arbitrary review routes.
const oldPFGo=pfGo;
pfGo=function(to){if(bypassCheck(to)){resetView();return;}oldPFGo(to)};
// When the learner finishes the whole track the only assessment offered is the mock.
const oldCertFinish=certFinish;
certFinish=function(timeout){const wasMock=state.certActive?.mode==='mock';oldCertFinish(timeout);if(wasMock){save();}}
function launchMock(){if(!canMock()){resetView();return;}certTrack=PF;if(state.certActive?.mode==='mock'){certResume();return}oldCertStart('mock');}
// If an older standalone practice session exists, stop it from taking over the new course.
if(state.certActive && state.certActive.mode!=='mock'){state.certActive=null;save()}
function action(act,b){const p=baseState(),d=p.daily;
 if(act==='home'){resetView();return;}
 if(act==='continue'){launchStage();return;}
 if(act==='mock'){launchMock();return;}
 if(act==='evidence'){if((state.certHistory||[]).some(x=>x.track===PF&&x.mode==='mock')){route='pf-evidence';render()}return;}
 if(act==='results'){const last=(state.certHistory||[]).filter(x=>x.track===PF&&x.mode==='mock').at(-1);if(last){certResultsShown=last.id;route='cert-results';render();}return;}
 if(act==='cal-prev'){p.calendarOffset=Math.max(-24,(p.calendarOffset||0)-1);save();render();return;}
 if(act==='cal-next'){p.calendarOffset=Math.min(0,(p.calendarOffset||0)+1);save();render();return;}
 if(act==='music'){p.music=!p.music;save();setMusic(p.music);render();return;}
 if(act==='sound'){p.sounds=!p.sounds;rexSoundEnabled=p.sounds;try{localStorage.setItem('identity-lab-rex-sound',p.sounds?'on':'off')}catch(err){}save();render();return;}
 if(act==='setup-choice'){if(!p.setupActive?.checked){p.setupActive.selected=Number(b.dataset.index);save();render()}return;}
 if(act==='setup-check'){let s=p.setupActive,l=SETUP[s.index];if(!s||s.checked||s.selected===null)return;s.checked=true;if(s.selected!==l.correct)p.setupMisses[l.id]=(p.setupMisses[l.id]||0)+1;save();render();resultTone(s.selected===l.correct);return;}
 if(act==='setup-next'){let s=p.setupActive;if(!s)return;if(s.screen===3&&!s.checked)return;
  if(s.screen===3){const l=SETUP[s.index];if(!p.setupCompleted.includes(l.id)){p.setupCompleted.push(l.id);state.xp=(state.xp||0)+8;touch()}s.screen=4;
  }else if(s.screen>=4){const next=SETUP.findIndex(x=>!p.setupCompleted.includes(x.id));if(next<0){p.setupActive=null;save();resetView();return;}p.setupActive={index:next,screen:0,selected:null,checked:false};
  }else{s.screen++;}save();render();window.scrollTo(0,0);return;}
 if(act==='daily-select'){if(d.checked)return;const q=dailyQuestion(d.items[d.index]),i=Number(b.dataset.index);d.selected=q.multi?(d.selected.includes(i)?d.selected.filter(x=>x!==i):[...d.selected,i]):[i];save();render();return;}
 if(act==='daily-check'){if(d.checked)return;const key=d.items[d.index],q=dailyQuestion(key);if(!q||d.selected.length!==q.answer.length)return;const good=d.selected.every(x=>q.answer.includes(x));d.checked=true;d.answers[key]={correct:good,at:Date.now()};dailyRecord(key,good);save();render();resultTone(good);return;}
 if(act==='daily-next'){if(!d.checked)return;if(d.index>=d.items.length-1){const right=Object.values(d.answers).filter(x=>x.correct).length;d.history.push({at:Date.now(),right,total:d.items.length,keys:[...d.items]});d.history=d.history.slice(-80);d.items=[];d.index=0;d.checked=false;d.selected=[];save();touch();resetView();return;}d.index++;d.selected=[];d.checked=false;save();render();window.scrollTo(0,0);return;}
}
// Original synthesized music; no external audio dependency, and no autoplay before a gesture.
let ctx=null,musicTick=null,musicStep=0;
function audio(){try{const AC=window.AudioContext||window.webkitAudioContext;ctx ||=new AC();if(ctx.state==='suspended')ctx.resume();return ctx}catch(e){return null}}
function tone(freq,delay=.0,seconds=.11,volume=.026,type='sine'){if(!baseState().sounds && type!=='music')return;const c=audio();if(!c)return;const start=c.currentTime+delay,o=c.createOscillator(),g=c.createGain();o.type=type==='music'?'sine':type;o.frequency.value=freq;g.gain.setValueAtTime(.0001,start);g.gain.exponentialRampToValueAtTime(Math.max(.0002,volume),start+.02);g.gain.exponentialRampToValueAtTime(.0001,start+seconds);o.connect(g);g.connect(c.destination);o.start(start);o.stop(start+seconds+.015)}
function resultTone(good){if(!baseState().sounds)return;if(good){tone(523,.00,.16,.039);tone(659,.13,.19,.035);tone(784,.28,.22,.031)}else{tone(330,0,.15,.024,'triangle');tone(262,.11,.24,.018,'triangle')}}
function musicBeat(){if(!baseState().music)return;const melody=[262,330,392,440,392,330,294,262,294,349,440,392,330,294,262,220];const n=musicStep++%melody.length;tone(melody[n],0,.65,.008,'music');if(n%4===0)tone([130.81,146.83,174.61,130.81][Math.floor(n/4)],0,1.18,.004,'music')}
function setMusic(on){if(musicTick){clearInterval(musicTick);musicTick=null}if(on){audio();musicBeat();musicTick=setInterval(musicBeat,650)}}
// Sound on buttons. The click is a user gesture, so browser audio policies are respected.
document.documentElement.addEventListener('click',function(ev){if(ev.target.closest('button:not(:disabled),a')){if(baseState().sounds)tone(445,0,.055,.011,'triangle')}},true);
baseState();
// The first opening of each calendar day begins with targeted recall when prior material exists.
if(state.certActive?.mode==='mock' && allComplete())route='cert-question';
else if(baseState().daily.items.length && baseState().daily.index<baseState().daily.items.length)route='pf-daily';
else if(!buildDaily())route='pf-path';
if(baseState().music) { // Browsers block starting audio without user action; leave the preference visible, start on first interaction.
 document.documentElement.addEventListener('pointerdown',()=>{if(baseState().music&&!musicTick)setMusic(true)},{once:true});
}
render();
})();
