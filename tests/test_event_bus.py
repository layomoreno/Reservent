import sys
from pathlib import Path

# Asegurar que el paquete app sea accesible desde la raíz
project_root = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(project_root))

import asyncio
import threading
import time
import pytest
from app.core.event_bus import EventBus

@pytest.mark.anyio
async def test_event_bus_publish_sync_from_thread():
    bus = EventBus()
    
    # Store the running event loop in the bus
    main_loop = asyncio.get_running_loop()
    bus._main_loop = main_loop
    
    called_event = threading.Event()
    callback_loop = None
    callback_thread_ident = None
    
    async def async_callback(val):
        nonlocal callback_loop, callback_thread_ident
        callback_loop = asyncio.get_running_loop()
        callback_thread_ident = threading.get_ident()
        called_event.set()
        
    bus.subscribe("TEST_EVENT", async_callback)
    
    # Define a target running in a background thread
    def thread_target():
        # Call publish_sync from this thread (without a running loop in this thread)
        bus.publish_sync("TEST_EVENT", val="test")
        
    # Start the thread and run the target
    t = threading.Thread(target=thread_target)
    t.start()
    
    # Give the thread up to 1 second to execute and complete
    # Since anyio/asyncio is running, we wait using sleep to let the event loop process tasks
    start_time = time.time()
    while not called_event.is_set() and time.time() - start_time < 2.0:
        await asyncio.sleep(0.05)
        
    t.join()
    
    assert called_event.is_set()
    assert callback_loop is main_loop
    assert callback_thread_ident == threading.get_ident()

def test_event_bus_event_name_keyword_argument():
    bus = EventBus()
    received_event_name = None
    
    def callback(event_name):
        nonlocal received_event_name
        received_event_name = event_name
        
    bus.subscribe("TEST_KW", callback)
    
    # This should not raise TypeError: EventBus.publish_sync() got multiple values for argument 'event_name'
    bus.publish_sync("TEST_KW", event_name="concert")
    
    assert received_event_name == "concert"

