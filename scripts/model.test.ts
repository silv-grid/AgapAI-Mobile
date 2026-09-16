import {test} from 'node:test';
import assert from 'node:assert/strict';
import {normalizeApiBaseUrl,displayMeasurement} from '../src/services/api/connection';
import {mapSessionSample,mapSessionSummary} from '../src/services/api/mappers';
test('connection preserves explicit local hosts and rejects unsafe addresses',()=>{
 for(const url of ['http://127.0.0.1:10000','http://10.0.2.2:10000','http://192.168.1.20:10000','https://example.test'])assert.equal(normalizeApiBaseUrl(url+'/'),url);
 for(const url of ['garbage','ftp://example.test','http://example.test','https://user:secret@example.test','https://example.test?token=secret'])assert.throws(()=>normalizeApiBaseUrl(url));
});
test('missing and nonfinite measurements never become measured zeros',()=>{
 for(const value of [null,undefined,NaN,Infinity,'12'])assert.equal(displayMeasurement(value),'Unavailable');
 assert.equal(displayMeasurement(0,1,' rpm'),'0.0 rpm');assert.equal(displayMeasurement(12.34,1),'12.3');
});
test('API mapping preserves missing sensors, dates and summary precedence',()=>{
 const date='2026-09-16T01:00:00Z';
 const sample=mapSessionSample({recorded_at:date,received_at:date,mic_raw:10,mic_rms:8,mic_peak:12,temperature:24,humidity:50,breathing_rate:null,movement_level:null,presence_detected:null,chunk_id:null});
 assert.equal(sample.breathingRate,null);assert.equal(sample.presenceDetected,null);assert.equal(sample.recordedAt.toISOString(),'2026-09-16T01:00:00.000Z');
 const summary=mapSessionSummary({session_id:'session-one',device_id:'device-one',status:'ended',started_at:date,updated_at:date,ended_at:date,sample_count:0,device_summary:{sample_count:5},backend_summary:{sample_count:0},final_summary:{sample_count:0},latest_pre_analysis:null,latest_device_response:null});
 assert.equal(summary.summaryMetrics?.sample_count,0);
 assert.throws(()=>mapSessionSample({recorded_at:'not a date'} as never));
});
