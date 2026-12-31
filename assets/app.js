  (function(){
    var cohorts={
      "SYN-001":{
        ribbon:[["Patient","Chart #PT-4812 (Sample) \u00b7 Day 45 postpartum"],["Reviewed","1 delivery"],["Source","complete and attested"],["Ruleset","postpartum-v1"]],
        safety:[["green","0 EHR Pop-Up Alerts"],["green","0 Chart Write-Backs"],["amber","Human Review Required"]],
        findings:[
          {id:"bp",title:"Postpartum Blood Pressure Recheck",subtitle:"Days 3\u201310 post-delivery",
           sub:"No valid blood pressure panel was recorded inside the Day 3\u201310 recheck window \u2014 the window has closed, so the recheck is counted as missed.",
           pill:"WINDOW CLOSED \u00b7 MISSED",pillClass:"missed",win:{pct:100,cls:"missed"},
           ruleId:"check_72hr_bp_rechecks",
           rationale:"The engine searched for a complete blood pressure panel (systolic and diastolic in mmHg) between Day 3 and Day 10 after delivery. No qualifying measurement was found. Because the window has closed, this is counted as a missed recheck.",
           action:"Schedule a blood pressure recheck if clinically indicated. Document any patient home monitoring.",
           codes:"LOINC 8480-6 (systolic)\nLOINC 8462-4 (diastolic)\nUCUM mm[Hg]\nBP panel: LOINC 85354-9",
           fhir:'{"resourceType":"Observation","status":"final",\n "code":{"coding":[{"system":"http://loinc.org",\n "code":"85354-9"}]},\n "component":[{"code":{"coding":[{"system":"http://loinc.org",\n "code":"8480-6"}]},\n "valueQuantity":{"value":125,"system":"http://unitsofmeasure.org","code":"mm[Hg]"}}]}',
           resource:"No qualifying Observation found. 0 records matched within Day 3\u201310."},
          {id:"hedis",title:"HEDIS Postpartum Care Visit",subtitle:"Days 7\u201384 quality window",
           sub:"No qualifying postpartum visit by Day 45 of the 84-day window \u2014 39 days remain to close the gap.",
           pill:"DAY 45 \u00b7 APPROACHING",pillClass:"approaching",win:{pct:49,cls:"approaching"},
           ruleId:"check_hedis_postpartum_window",
           rationale:"The engine searched for a postpartum follow-up encounter with ICD-10-CM Z39.2 within Day 7 to Day 84. No qualifying visit by Day 45. Approaching threshold reached, 84-day window still open.",
           action:"Encourage the patient to schedule a postpartum follow-up before Day 84.",
           codes:"ICD-10-CM Z39.2\nSystem: http://hl7.org/fhir/sid/icd-10-cm\nAllowlist role: postpartum_follow_up",
           fhir:'{"resourceType":"Encounter","status":"finished",\n "type":[{"coding":[{"system":"urn:clinic:test","code":"delivery"}]}],\n "diagnosis":[{"condition":{"reference":"Condition/postpartum-1"}}]}',
           resource:"No qualifying Encounter with ICD-10-CM Z39.2 found by Day 45."},
          {id:"dq",title:"Record Completeness & Safety Check",subtitle:"Source attestation & quarantine",
           sub:"All source records passed validation. Zero malformed. Zero quarantined. Attestation verified.",
           pill:"VERIFIED \u00b7 SAFE",pillClass:"ok",
           ruleId:"PostpartumSourceCoverage",
           rationale:"The source FHIR bundle was ingested and validated. All resource counts are displayable. No malformed or quarantined records found.",
           action:"No action required. Records are clean and validated.",
           codes:"completeness_attested: true\ninput_format: fhir-json",
           fhir:'{"metric_ruleset_version":"1.0.0",\n "code_allowlist_sha256":"a1b2c3...",\n "completeness_attested":true}',
           resource:"DigestMetrics validated. No QuarantinedPostpartumDataError raised."}
        ],
        bundle:{"resourceType":"Bundle","type":"collection","entry":[
          {"resource":{"resourceType":"Encounter","id":"delivery-1","status":"finished","subject":{"reference":"Patient/p-1"},"period":{"start":"2024-01-01T00:00:00Z"},"type":[{"coding":[{"system":"urn:clinic:test","code":"delivery"}]}]}},
          {"resource":{"resourceType":"Encounter","id":"follow-up-1","status":"finished","subject":{"reference":"Patient/p-1"},"period":{"start":"2024-02-15T00:00:00Z"},"location":[{"location":{"reference":"Location/clinic-1"}}],"diagnosis":[{"condition":{"reference":"Condition/postpartum-1"}}]}},
          {"resource":{"resourceType":"Condition","id":"postpartum-1","subject":{"reference":"Patient/p-1"},"encounter":{"reference":"Encounter/follow-up-1"},"code":{"coding":[{"system":"ICD-10-CM","code":"Z39.2"}]}}},
          {"resource":{"resourceType":"Observation","id":"bp-1","status":"final","subject":{"reference":"Patient/p-1"},"effectiveDateTime":"2024-01-05T00:00:00Z","code":{"coding":[{"system":"http://loinc.org","code":"85354-9"}]},"component":[{"code":{"coding":[{"system":"http://loinc.org","code":"8480-6"}]},"valueQuantity":{"value":125,"system":"http://unitsofmeasure.org","code":"mm[Hg]","unit":"mmHg"}},{"code":{"coding":[{"system":"http://loinc.org","code":"8462-4"}]},"valueQuantity":{"value":80,"system":"http://unitsofmeasure.org","code":"mm[Hg]","unit":"mmHg"}}]}}
        ]},
        trace:function(c){return[
          {ts:"00:00.012",msg:"build_postpartum_digest() \u2014 input_format: fhir-json",cls:"ok"},
          {ts:"00:00.018",msg:"_read_fhir_resources(): Bundle parsed, 4 entries extracted",cls:"ok"},
          {ts:"00:00.022",msg:"_fhir_records(): Encounter=2, Condition=1, Observation=1",cls:"ok"},
          {ts:"00:00.026",msg:"_validate_allowlisted_evidence_links(): PASS",cls:"ok"},
          {ts:"00:00.030",msg:"PostpartumSourceCoverage: completeness_attested=true",cls:"ok"},
          {ts:"00:00.034",msg:"Delivery identification: 1 validated delivery (delivery-1)",cls:"ok"},
          {ts:"00:00.038",msg:"check_72hr_bp_rechecks(): Day 3\u201310, cutoff="+c+", 0 panels \u2192",cls:"warn",extra:"MISSED"},
          {ts:"00:00.042",msg:"check_hedis_postpartum_window(): Day 7\u201384, allowlist Z39.2",cls:"ok"},
          {ts:"00:00.046",msg:"  \u2192 approaching=True, overdue=False (Day 45)",cls:"warn",extra:"APPROACHING"},
          {ts:"00:00.050",msg:"Quarantine: 0 malformed, 0 quarantined",cls:"ok",extra:"CLEAN"},
          {ts:"00:00.054",msg:"DigestMetrics: missed_bp=1, approaching_hedis=True",cls:"ok"},
          {ts:"00:00.058",msg:"execution_mode: passive_cds \u00b7 requires_human_verification: true",cls:"ok"}
        ]}
      },
      "SYN-002":{
        ribbon:[["Patient","Chart #PT-4819 (Sample) \u00b7 Day 52 postpartum"],["Reviewed","1 delivery"],["Source","complete and attested"],["Ruleset","postpartum-v1"]],
        safety:[["green","0 EHR Pop-Up Alerts"],["green","0 Chart Write-Backs"],["green","All Quality Goals Met"]],
        findings:[
          {id:"bp",title:"Postpartum Blood Pressure Recheck",subtitle:"Days 3\u201310 post-delivery",
           sub:"Blood pressure 118/76 mmHg recorded on Day 6 \u2014 inside the Day 3\u201310 window. Recheck satisfied.",
           pill:"WINDOW SATISFIED \u00b7 PASS",pillClass:"pass",win:{pct:43,cls:"pass"},
           ruleId:"check_72hr_bp_rechecks",
           rationale:"A complete blood pressure panel (systolic 118, diastolic 76 in mmHg) was recorded on Day 6, within the 72-hour to 10-day postpartum window. Values are within physiological bounds (40\u2013350 / 20\u2013250 mmHg).",
           action:"No action required. Blood pressure recheck documented and valid.",
           codes:"LOINC 8480-6 (systolic): 118\nLOINC 8462-4 (diastolic): 76\nUCUM mm[Hg]\nDay offset: +6",
           fhir:'{"resourceType":"Observation","status":"final",\n "effectiveDateTime":"2024-01-07T00:00:00Z",\n "code":{"coding":[{"system":"http://loinc.org","code":"85354-9"}]},\n "component":[{"code":{"coding":[{"system":"http://loinc.org","code":"8480-6"}]},\n "valueQuantity":{"value":118,"system":"http://unitsofmeasure.org","code":"mm[Hg]"}},\n {"code":{"coding":[{"system":"http://loinc.org","code":"8462-4"}]},\n "valueQuantity":{"value":76,"system":"http://unitsofmeasure.org","code":"mm[Hg]"}}]}',
           resource:"Observation bp-1: systolic 118 mmHg, diastolic 76 mmHg at Day 6."},
          {id:"hedis",title:"HEDIS Postpartum Care Visit",subtitle:"Days 7\u201384 quality window",
           sub:"Postpartum visit with ICD-10-CM Z39.2 documented on Day 38 \u2014 inside the Day 7\u201384 window. Goal met.",
           pill:"COMPLETED \u00b7 PASS",pillClass:"pass",win:{pct:40,cls:"pass"},
           ruleId:"check_hedis_postpartum_window",
           rationale:"A postpartum follow-up encounter with ICD-10-CM Z39.2 was documented on Day 38, within the Day 7 to Day 84 quality window. The qualifies_for_hedis flag is true.",
           action:"No action required. Postpartum care visit documented and qualified.",
           codes:"ICD-10-CM Z39.2\nSystem: http://hl7.org/fhir/sid/icd-10-cm\nDay offset: +38\nqualifies_for_hedis: true",
           fhir:'{"resourceType":"Encounter","id":"follow-up-1",\n "status":"finished",\n "period":{"start":"2024-02-08T00:00:00Z"},\n "diagnosis":[{"condition":{"reference":"Condition/postpartum-1"}}]}',
           resource:"Encounter follow-up-1 at Day 38 with Condition Z39.2."},
          {id:"dq",title:"Record Completeness & Safety Check",subtitle:"Source attestation & quarantine",
           sub:"All source records passed validation. Zero malformed. Zero quarantined.",
           pill:"VERIFIED \u00b7 SAFE",pillClass:"ok",
           ruleId:"PostpartumSourceCoverage",
           rationale:"The source FHIR bundle was ingested and validated. No malformed or quarantined records found.",
           action:"No action required. Records are clean and validated.",
           codes:"completeness_attested: true\ninput_format: fhir-json",
           fhir:'{"metric_ruleset_version":"1.0.0",\n "code_allowlist_sha256":"d4e5f6...",\n "completeness_attested":true}',
           resource:"DigestMetrics validated. No QuarantinedPostpartumDataError raised."}
        ],
        bundle:{"resourceType":"Bundle","type":"collection","entry":[
          {"resource":{"resourceType":"Encounter","id":"delivery-1","status":"finished","subject":{"reference":"Patient/p-1"},"period":{"start":"2024-01-01T00:00:00Z"},"type":[{"coding":[{"system":"urn:clinic:test","code":"delivery"}]}]}},
          {"resource":{"resourceType":"Encounter","id":"follow-up-1","status":"finished","subject":{"reference":"Patient/p-1"},"period":{"start":"2024-02-08T00:00:00Z"},"location":[{"location":{"reference":"Location/clinic-1"}}],"diagnosis":[{"condition":{"reference":"Condition/postpartum-1"}}]}},
          {"resource":{"resourceType":"Condition","id":"postpartum-1","subject":{"reference":"Patient/p-1"},"encounter":{"reference":"Encounter/follow-up-1"},"code":{"coding":[{"system":"ICD-10-CM","code":"Z39.2"}]}}},
          {"resource":{"resourceType":"Observation","id":"bp-1","status":"final","subject":{"reference":"Patient/p-1"},"effectiveDateTime":"2024-01-07T00:00:00Z","code":{"coding":[{"system":"http://loinc.org","code":"85354-9"}]},"component":[{"code":{"coding":[{"system":"http://loinc.org","code":"8480-6"}]},"valueQuantity":{"value":118,"system":"http://unitsofmeasure.org","code":"mm[Hg]","unit":"mmHg"}},{"code":{"coding":[{"system":"http://loinc.org","code":"8462-4"}]},"valueQuantity":{"value":76,"system":"http://unitsofmeasure.org","code":"mm[Hg]","unit":"mmHg"}}]}}
        ]},
        trace:function(c){return[
          {ts:"00:00.012",msg:"build_postpartum_digest() \u2014 input_format: fhir-json",cls:"ok"},
          {ts:"00:00.018",msg:"_read_fhir_resources(): Bundle parsed, 4 entries extracted",cls:"ok"},
          {ts:"00:00.022",msg:"_fhir_records(): Encounter=2, Condition=1, Observation=1",cls:"ok"},
          {ts:"00:00.026",msg:"_validate_allowlisted_evidence_links(): PASS",cls:"ok"},
          {ts:"00:00.030",msg:"PostpartumSourceCoverage: completeness_attested=true",cls:"ok"},
          {ts:"00:00.034",msg:"Delivery identification: 1 validated delivery (delivery-1)",cls:"ok"},
          {ts:"00:00.038",msg:"check_72hr_bp_rechecks(): Day 3\u201310, 118/76 mmHg at Day 6 \u2192",cls:"ok",extra:"PASS"},
          {ts:"00:00.042",msg:"check_hedis_postpartum_window(): Day 7\u201384, Z39.2 at Day 38",cls:"ok"},
          {ts:"00:00.046",msg:"  \u2192 approaching=False, overdue=False, qualifying=True",cls:"ok",extra:"COMPLETED"},
          {ts:"00:00.050",msg:"Quarantine: 0 malformed, 0 quarantined",cls:"ok",extra:"CLEAN"},
          {ts:"00:00.054",msg:"DigestMetrics: missed_bp=0, hedis_postpartum_gaps=False",cls:"ok"},
          {ts:"00:00.058",msg:"execution_mode: passive_cds \u00b7 requires_human_verification: true",cls:"ok"}
        ]}
      },
      "SYN-003":{
        ribbon:[["Patient","Chart #PT-4824 (Synthetic Sample) \u00b7 chart incomplete"],["Reviewed","1 delivery (held)"],["Source","incomplete"],["Ruleset","postpartum-v1"]],
        safety:[["green","0 EHR Pop-Up Alerts"],["green","0 Chart Write-Backs"],["amber","Source Incomplete \u2014 Safely Held"]],
        findings:[
          {id:"bp",title:"Postpartum Blood Pressure Recheck",subtitle:"Days 3\u201310 post-delivery",
           sub:"Missing delivery discharge timestamp prevents window evaluation. Metric withheld.",
           pill:"FAIL-CLOSED \u00b7 HELD",pillClass:"hold",win:{pct:0,cls:"held",held:true},
           ruleId:"check_72hr_bp_rechecks",
           rationale:"The source completeness flag is false. The delivery encounter lacks a valid period.start timestamp. The window boundary cannot be calculated, so the metric is withheld.",
           action:"Verify the delivery encounter has a valid discharge timestamp. Re-run the audit once the source is complete.",
           codes:"source_complete: false\nQuarantinedPostpartumDataError: observation source is incomplete",
           fhir:'{"error":"QuarantinedPostpartumDataError",\n "reason":"observation source is incomplete"}',
           resource:"Delivery encounter missing period.start. Source cannot be safely normalized."},
          {id:"hedis",title:"HEDIS Postpartum Care Visit",subtitle:"Days 7\u201384 quality window",
           sub:"Upstream source incomplete. HEDIS evaluation withheld.",
           pill:"FAIL-CLOSED \u00b7 HELD",pillClass:"hold",win:{pct:0,cls:"held",held:true},
           ruleId:"check_hedis_postpartum_window",
           rationale:"The source completeness flag is false. The postpartum encounter source is incomplete, so the HEDIS window evaluation cannot proceed.",
           action:"Verify all source records are complete and attested. Re-run the audit once validated.",
           codes:"source_complete: false\nQuarantinedPostpartumDataError: postpartum encounter source is incomplete",
           fhir:'{"error":"QuarantinedPostpartumDataError",\n "reason":"postpartum encounter source is incomplete"}',
           resource:"Source coverage not attested. HEDIS evaluation withheld."},
          {id:"dq",title:"Record Completeness & Safety Check",subtitle:"Source attestation & quarantine",
           sub:"Incomplete bundle quarantined. Zero write-backs. Metrics unavailable.",
           pill:"ATTESTATION FAILED \u00b7 HELD",pillClass:"hold",
           ruleId:"PostpartumSourceCoverage",
           rationale:"The completeness attestation is false. The bundle is quarantined. No metrics are reported. Metrics unavailable, never zero.",
           action:"Review the source data completeness attestation. Ensure all required timestamps are present.",
           codes:"completeness_attested: false\ninput_format: fhir-json\nquarantine_reasons: source completeness was not confirmed",
           fhir:'{"metric_ruleset_version":"1.0.0",\n "completeness_attested":false,\n "quarantine_reasons":["source completeness was not confirmed"]}',
           resource:"DigestMetrics quarantined. No metrics reported."}
        ],
        bundle:{"resourceType":"Bundle","type":"collection","entry":[
          {"resource":{"resourceType":"Encounter","id":"delivery-1","status":"finished","subject":{"reference":"Patient/p-1"},"period":{"start":"2024-01-01T00:00:00Z"},"type":[{"coding":[{"system":"urn:clinic:test","code":"delivery"}]}]}},
          {"resource":{"resourceType":"Condition","id":"postpartum-1","subject":{"reference":"Patient/p-1"},"encounter":{"reference":"Encounter/delivery-1"},"code":{"coding":[{"system":"ICD-10-CM","code":"Z39.2"}]}}}
        ]},
        trace:function(c){return[
          {ts:"00:00.012",msg:"build_postpartum_digest() \u2014 input_format: fhir-json",cls:"ok"},
          {ts:"00:00.016",msg:"_read_fhir_resources(): Bundle parsed, 2 entries extracted",cls:"ok"},
          {ts:"00:00.020",msg:"_fhir_records(): Encounter=1, Condition=1",cls:"ok"},
          {ts:"00:00.024",msg:"source_complete=False \u2192 QuarantinedPostpartumDataError raised",cls:"warn",extra:"HELD"},
          {ts:"00:00.028",msg:"PostpartumSourceCoverage: completeness_attested=false",cls:"warn"},
          {ts:"00:00.032",msg:"check_72hr_bp_rechecks(): HELD \u2014 observation source incomplete",cls:"warn",extra:"HELD"},
          {ts:"00:00.036",msg:"check_hedis_postpartum_window(): HELD \u2014 encounter source incomplete",cls:"warn",extra:"HELD"},
          {ts:"00:00.040",msg:"Quarantine: incomplete source, attestation not confirmed",cls:"warn"},
          {ts:"00:00.044",msg:"DigestMetrics: all metrics withheld (null). 0 write-backs.",cls:"warn"},
          {ts:"00:00.048",msg:"execution_mode: passive_cds \u00b7 requires_human_verification: true",cls:"ok"}
        ]}
      }
    };
    var activeCohort="SYN-001",selectedFinding=null,lastRunTime="Day +45",freshFrame=0,freshTimer=0;
    function esc(s){var d=document.createElement("div");d.textContent=s;return d.innerHTML;}
    function renderRibbon(){
      var c=cohorts[activeCohort],h="";
      for(var i=0;i<c.ribbon.length;i++) h+='<span><small class="ribbon-key">'+esc(c.ribbon[i][0])+':</small> <strong>'+esc(c.ribbon[i][1])+'</strong></span>';
      document.getElementById("review-ribbon").innerHTML=h;
    }
    function renderFindings(){
      var c=cohorts[activeCohort],list=document.getElementById("finding-list"),h="";
      for(var i=0;i<c.findings.length;i++){
        var f=c.findings[i];
        h+='<div class="' + 'fcard st-'+f.pillClass+(selectedFinding===f.id?" selected":"")+'" data-fid="'+f.id+'">';
        h+='<div class="fcard-head"><div><div class="fcard-title">'+esc(f.title)+'</div>';
        h+='<div class="fcard-sub">'+esc(f.subtitle)+'</div></div>';
        h+='<span class="fpill '+f.pillClass+'">'+esc(f.pill)+'</span></div>';
        h+='<div class="fcard-sub">'+esc(f.sub)+'</div>';
        if(f.win) h+='<div class="wbar"><div class="wbar-fill '+f.win.cls+'" style="width:'+f.win.pct+'%"></div></div>';
        h+='<div class="mobile-inline-drawer">';
        h+='<div class="insp-label">Recommended Clinic Action</div><div class="insp-action" style="font-size:12px">'+esc(f.action)+'</div>';
        h+='<details class="mobile-rationale" onclick="event.stopPropagation()"><summary>Why this was flagged</summary>';
        h+='<div class="insp-val">'+esc(f.rationale)+'</div></details>';
        h+='<details class="mobile-tech-proof" onclick="event.stopPropagation()"><summary onclick="event.stopPropagation()">Technical &amp; FHIR Proof ▾</summary>';
        h+='<div class="insp-label">Rule ID</div><div class="insp-code">'+esc(f.ruleId)+'</div>';
        h+='<div class="insp-label">Code Match</div><div class="insp-code">'+esc(f.codes).replace(/\n/g,"<br>")+'</div>';
        h+='<div class="insp-label">FHIR Resource Snippet</div><div class="insp-json">'+esc(f.fhir)+'</div>';
        h+='</details>';
        h+='</div>';
        h+='</div>';
      }
      h+='<div class="safety-strip" id="safety-strip">';
      for(var i=0;i<c.safety.length;i++){
        h+='<div class="safety-item"><span class="safety-dot '+c.safety[i][0]+'"></span><strong>'+esc(c.safety[i][1])+'</strong></div>';
      }
      h+='</div>';
      list.innerHTML=h;
      list.querySelectorAll(".fcard").forEach(function(row){
        row.addEventListener("click",function(){selectFinding(this.dataset.fid,true);});
      });
    }
    function selectFinding(fid,withFeedback){
      if(selectedFinding===fid)return;
      var c=cohorts[activeCohort],f=null;
      for(var i=0;i<c.findings.length;i++) if(c.findings[i].id===fid) f=c.findings[i];
      if(!f)return;
      selectedFinding=fid;
      var h='<div class="insp-card" id="insp-content">';
      h+='<div class="insp-heading">Clinical Summary</div>';
      h+='<div class="insp-label">Clinical Rationale</div><div class="insp-val">'+esc(f.rationale)+'</div>';
      h+='<div class="insp-label">Recommended Clinic Action</div><div class="insp-action">'+esc(f.action)+'</div>';
      h+='<div class="insp-sep"></div>';
      h+='<details class="desktop-tech-proof">';
      h+='<summary style="cursor:pointer;color:var(--site-cyan);font:600 11px/1.4 \'Segoe UI Variable\',\'Segoe UI\',sans-serif;list-style:none;margin-bottom:8px">Technical &amp; FHIR Verification ▾</summary>';
      h+='<div class="insp-heading" style="margin-top:8px">Deterministic Rule &amp; FHIR Evidence</div>';
      h+='<div class="insp-label">Rule ID</div><div class="insp-code">'+esc(f.ruleId)+'</div>';
      h+='<div class="insp-label">Code Match</div><div class="insp-code">'+esc(f.codes).replace(/\n/g,"<br>")+'</div>';
      h+='<div class="insp-label">FHIR Resource Snippet</div><div class="insp-json">'+esc(f.fhir)+'</div>';
      h+='<button class="insp-copy-btn" id="insp-copy-fhir">Copy Snippet</button>';
      h+='<div class="insp-label">Resource Detail</div><div class="insp-val">'+esc(f.resource)+'</div>';
      h+='</details>';
      h+='</div>';
      document.getElementById("inspector").innerHTML=h;
      document.getElementById("insp-copy-fhir").addEventListener("click",function(){
        navigator.clipboard.writeText(f.fhir).then(function(){
          this.textContent="Copied \u2713";var b=this;setTimeout(function(){b.textContent="Copy Snippet";},1500);
        });
      });
      renderFindings();
      if(withFeedback){
        var selectedCard=document.querySelector("#finding-list .fcard.selected");
        if(selectedCard){
          requestAnimationFrame(function(){
            if(selectedCard.isConnected)selectedCard.classList.add("selection-feedback");
          });
          setTimeout(function(){selectedCard.classList.remove("selection-feedback");},400);
        }
      }
    }
    function renderFhir(){
      var c=cohorts[activeCohort],json=JSON.stringify(c.bundle,null,2);
      var hl=json.replace(/"([^"]+)":/g,'<span class="fk">"$1"</span>:')
        .replace(/: "([^"]+)"/g,': <span class="fv">"$1"</span>')
        .replace(/: (\d+\.?\d*)/g,': <span class="fn">$1</span>')
        .replace(/: (true|false|null)/g,': <span class="fv">$1</span>');
      document.getElementById("fhir-content").innerHTML=hl;
      document.getElementById("fhir-label").textContent="FHIR R4 Bundle \u00b7 "+activeCohort;
    }
    function renderRuleset(){
      document.getElementById("ruleset-block").textContent=
        "POSTPARTUM_METRIC_RULESET_VERSION: 1.0.0\n"+
        "PROFILE: outpatient_clinic\n"+
        "BP_WINDOW: 72h\u2013240h (Day 3\u201310)\n"+
        "BP_PANEL_CODE: LOINC 85354-9\n"+
        "BP_SYSTOLIC: LOINC 8480-6 (http://loinc.org)\n"+
        "BP_DIASTOLIC: LOINC 8462-4 (http://loinc.org)\n"+
        "UCUM: mm[Hg] (http://unitsofmeasure.org)\n"+
        "HEDIS_WINDOW: Day 7\u201384\n"+
        "HEDIS_ALLOWLIST: ICD-10-CM Z39.2\n"+
        "HEDIS_ALLOWLIST_SYSTEM: http://hl7.org/fhir/sid/icd-10-cm\n"+
        "HEDIS_APPROACHING_THRESHOLD: Day 45\n"+
        "ALLOWLIST_ROLE: postpartum_follow_up\n"+
        "FAIL_MODE: empty allowlist \u2192 metrics unavailable\n"+
        "OPEN_WINDOW: contributes zero (never guessed)\n"+
        "ATTESTATION: required before metrics reported\n"+
        "SOURCE_FORMATS: fhir-json, fhir-ndjson, safe-harbor-csv\n"+
        "BP_BOUNDS: systolic 40\u2013350, diastolic 20\u2013250\n"+
        "DELIVERY_ALLOWLIST_ROLE: delivery";
    }
    function renderTrace(){
      var c=cohorts[activeCohort],lines=c.trace(lastRunTime),h="";
      for(var i=0;i<lines.length;i++){
        var l=lines[i];
        h+='<span class="trace-line"><span class="ln">'+(i+1)+'</span>';
        h+='<span class="ts">['+l.ts+']</span> '+esc(l.msg);
        if(l.extra) h+=' <span class="'+l.cls+'">'+esc(l.extra)+'</span>';
        h+='</span>';
      }
      document.getElementById("trace-content").innerHTML=h;
      document.getElementById("trace-label").textContent="Digest Generator Log \u00b7 "+activeCohort+" \u00b7 cutoff: "+lastRunTime;
    }
    function flashFresh(){
      var fl=document.getElementById("finding-list");
      if(!fl)return;
      if(freshFrame)cancelAnimationFrame(freshFrame);
      if(freshTimer)clearTimeout(freshTimer);
      fl.classList.remove("fresh");
      freshFrame=requestAnimationFrame(function(){
        freshFrame=0;
        fl.classList.add("fresh");
        freshTimer=setTimeout(function(){fl.classList.remove("fresh");freshTimer=0;},450);
      });
    }
    function renderAll(skipFindings){renderRibbon();if(!skipFindings)renderFindings();renderFhir();renderRuleset();renderTrace();}
    /* ── View switching ── */
    var items=document.querySelectorAll(".pivot-item");
    var views=document.querySelectorAll(".view");
    function switchView(name){
      items.forEach(function(it){it.classList.toggle("active",it.dataset.view===name);});
      views.forEach(function(v){v.classList.toggle("active",v.id==="v-"+name);});
    }
    items.forEach(function(it){it.addEventListener("click",function(){switchView(this.dataset.view);});});
    /* ── Cohort switching ── */
    var cohortPicker=document.querySelector(".cohort-picker");
    var cohortFeedbackFrame=0;
    function flashCohortPicker(){
      if(!cohortPicker)return;
      cohortPicker.classList.remove("selection-feedback");
      if(cohortFeedbackFrame)cancelAnimationFrame(cohortFeedbackFrame);
      cohortFeedbackFrame=requestAnimationFrame(function(){
        cohortPicker.classList.add("selection-feedback");
        cohortFeedbackFrame=0;
      });
    }
    document.getElementById("cohort-select").addEventListener("change",function(){
      flashCohortPicker();
      activeCohort=this.value;selectedFinding=null;
      lastRunTime=this.value==="SYN-001"?"Day +45":this.value==="SYN-002"?"Day +52":"N/A (held)";
      renderAll(true);
      if(cohorts[activeCohort].findings.length) selectFinding(cohorts[activeCohort].findings[0].id);
      else renderFindings();
      flashFresh();
    });
    /* ── Maximize toggle ── */
    var maximized=false;
    document.getElementById("btn-maximize").addEventListener("click",function(){
      maximized=!maximized;
      var app=document.getElementById("app");
      app.style.maxWidth=maximized?"1240px":"1080px";
      this.querySelector("svg").innerHTML=maximized?
        '<path d="M3 1h6v6" stroke="#94a3b8" stroke-width="1" fill="none"/><rect x="1" y="3" width="8" height="6" stroke="#94a3b8" stroke-width="1" fill="none"/>':
        '<rect x="1" y="1" width="8" height="8" stroke="#94a3b8" stroke-width="1" fill="none"/>';
    });
    /* ── Keyboard shortcuts ── */
    var cmdOpen=false;
    document.addEventListener("keydown",function(e){
      var overlay=document.getElementById("cmd-overlay");
      if(e.key==="Escape"){if(overlay.classList.contains("open")){overlay.classList.remove("open");cmdOpen=false;return;}}
      if((e.metaKey||e.ctrlKey)&&e.key==="k"){
        e.preventDefault();overlay.classList.toggle("open");cmdOpen=overlay.classList.contains("open");
        if(cmdOpen){document.getElementById("cmd-input").value="";renderCmdList("");document.getElementById("cmd-input").focus();}
        return;
      }
      if(cmdOpen)return;
      if(e.target.tagName==="INPUT"||e.target.tagName==="TEXTAREA"||e.target.tagName==="SELECT")return;
      if(e.key==="1")switchView("review");
      if(e.key==="2")switchView("fhir");
      if(e.key==="3")switchView("scopes");
      if(e.key==="4")switchView("trace");
    });
    /* ── Re-run Audit ── */
    document.getElementById("btn-rerun").addEventListener("click",function(){
      var btn=this,bar=document.getElementById("rerun-progress"),icon=btn.querySelector("svg"),labelNode=null,status=document.getElementById("rerun-status");
      for(var n=0;n<btn.childNodes.length;n++) if(btn.childNodes[n].nodeType===3&&btn.childNodes[n].nodeValue.trim()){labelNode=btn.childNodes[n];break;}
      if(!status){
        status=document.createElement("span");
        status.id="rerun-status";
        status.className="a11y-status";
        status.setAttribute("aria-live","polite");
        status.setAttribute("aria-atomic","true");
        btn.parentNode.insertBefore(status,btn.nextSibling);
      }
      var originalIcon=icon.innerHTML,reducedMotion=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      btn.classList.add("running");btn.disabled=true;btn.setAttribute("aria-label","Refreshing sample review");
      labelNode.nodeValue=" Refreshing";status.textContent="Refreshing the sample review.";
      bar.style.width="0%";
      var steps=reducedMotion?[100]:[15,35,55,75,90,100],i=0;
      function tick(){
        if(i>=steps.length){
          btn.classList.remove("running");btn.classList.add("complete");
          icon.innerHTML='<path d="m5 12.5 4.5 4.5L19 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>';
          labelNode.nodeValue=" Updated";btn.setAttribute("aria-label","Sample review refreshed");
          status.textContent="Sample review refreshed. This is demo data; no EHR was connected.";
          bar.style.width="0%";flashFresh();
          setTimeout(function(){
            btn.classList.remove("complete");btn.disabled=false;
            icon.innerHTML=originalIcon;labelNode.nodeValue=" Re-run Audit";
            btn.setAttribute("aria-label","Re-run sample audit");
          },1000);
          return;
        }
        bar.style.width=steps[i]+"%";i++;
        setTimeout(tick,reducedMotion?0:90);
      }
      tick();
    });
    /* ── Export / Copy ── */
    document.getElementById("btn-export").addEventListener("click",function(){
      var c=cohorts[activeCohort];
      var payload={cohort:activeCohort,cutoff:lastRunTime,
        findings:c.findings.map(function(f){return{id:f.id,rule:f.ruleId,pill:f.pill,status:f.pillClass};}),
        bundle:c.bundle,source_coverage:{completeness_attested:activeCohort!=="SYN-003",input_format:"fhir-json"}};
      var text=JSON.stringify(payload,null,2),btn=this;
      var blob=new Blob([text],{type:"application/json"});
      var url=URL.createObjectURL(blob);
      var a=document.createElement("a");
      a.href=url;
      a.download="pallas-audit-"+activeCohort+"-"+lastRunTime.replace(/[^a-zA-Z0-9]/g,"")+".json";
      document.body.appendChild(a);a.click();document.body.removeChild(a);
      URL.revokeObjectURL(url);
      btn.textContent="Downloaded \u2713";setTimeout(function(){btn.textContent="Export Audit JSON";},1500);
    });
    document.getElementById("btn-copy-bundle").addEventListener("click",function(){
      var text=JSON.stringify(cohorts[activeCohort].bundle,null,2),btn=this;
      navigator.clipboard.writeText(text).then(function(){btn.textContent="Copied \u2713";setTimeout(function(){btn.textContent="Copy Bundle";},1500);});
    });
    document.getElementById("btn-copy-trace").addEventListener("click",function(){
      var el=document.getElementById("trace-content"),text=el.innerText,btn=this;
      navigator.clipboard.writeText(text).then(function(){btn.textContent="Copied \u2713";setTimeout(function(){btn.textContent="Copy Trace JSON";},1500);});
    });
    /* ── Command Palette ── */
    var cmdActions=[
      {label:"Switch to Chart #PT-4812",kbd:"1",fn:function(){activeCohort="SYN-001";selectedFinding=null;lastRunTime="Day +45";document.getElementById("cohort-select").value="SYN-001";flashCohortPicker();renderAll(true);selectFinding("bp");flashFresh();}},
      {label:"Switch to Chart #PT-4819",kbd:"2",fn:function(){activeCohort="SYN-002";selectedFinding=null;lastRunTime="Day +52";document.getElementById("cohort-select").value="SYN-002";flashCohortPicker();renderAll(true);selectFinding("bp");flashFresh();}},
      {label:"Switch to Chart #PT-4824",kbd:"3",fn:function(){activeCohort="SYN-003";selectedFinding=null;lastRunTime="N/A (held)";document.getElementById("cohort-select").value="SYN-003";flashCohortPicker();renderAll(true);selectFinding("bp");flashFresh();}},
      {label:"Re-run Deterministic Audit",kbd:"R",fn:function(){document.getElementById("btn-rerun").click();}},
      {label:"Inspect FHIR R4 Bundle",kbd:"F",fn:function(){switchView("fhir");}},
      {label:"View Athenahealth Scopes",kbd:"S",fn:function(){switchView("scopes");}},
      {label:"Copy Audit Trace JSON",kbd:"C",fn:function(){document.getElementById("btn-copy-trace").click();}}
    ];
    function renderCmdList(filter){
      var list=document.getElementById("cmd-list"),h="",f=filter.toLowerCase();
      cmdActions.forEach(function(a){
        if(f&&a.label.toLowerCase().indexOf(f)===-1)return;
        h+='<div class="cmd-item" data-action="'+esc(a.label)+'"><span>'+esc(a.label)+'</span><kbd>'+a.kbd+'</kbd></div>';
      });
      if(!h)h='<div class="cmd-empty">No matching commands</div>';
      list.innerHTML=h;
      list.querySelectorAll(".cmd-item").forEach(function(item){
        item.addEventListener("click",function(){
          var action=this.dataset.action;
          cmdActions.forEach(function(a){if(a.label===action)a.fn();});
          document.getElementById("cmd-overlay").classList.remove("open");cmdOpen=false;
        });
      });
    }
    document.getElementById("cmd-overlay").addEventListener("click",function(e){
      if(e.target===this){this.classList.remove("open");cmdOpen=false;}
    });
    document.getElementById("cmd-input").addEventListener("input",function(){renderCmdList(this.value);});
    /* ── Initialization ── */
    function init(){
      renderAll(true);
      selectFinding("bp");
      flashFresh();
    }
    if(document.readyState!=="loading"){init();}
    else{document.addEventListener("DOMContentLoaded",init);}
  })();
