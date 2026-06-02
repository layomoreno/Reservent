from typing import Callable, Dict, List, Any
import asyncio

class EventBus:
    """
    Patrón Observer: Bus de eventos centralizado.
    Permite suscribir funciones a eventos específicos y despacharlos asíncronamente.
    """
    def __init__(self):
        self._subscribers: Dict[str, List[Callable]] = {}
        self._main_loop: Any = None

    def subscribe(self, event_name: str, callback: Callable):
        if event_name not in self._subscribers:
            self._subscribers[event_name] = []
        if callback not in self._subscribers[event_name]:
            self._subscribers[event_name].append(callback)
        try:
            self._main_loop = asyncio.get_running_loop()
        except RuntimeError:
            pass

    def unsubscribe(self, event_name: str, callback: Callable):
        if event_name in self._subscribers:
            try:
                self._subscribers[event_name].remove(callback)
            except ValueError:
                pass

    def publish_sync(self, event_name: str, /, *args, **kwargs):
        """
        Publica un evento de forma síncrona.
        Útil para llamadas desde endpoints síncronos de FastAPI (Threadpool).
        """
        if event_name in self._subscribers:
            for callback in self._subscribers[event_name]:
                try:
                    if asyncio.iscoroutinefunction(callback):
                        loop = self._main_loop
                        if loop and loop.is_running():
                            asyncio.run_coroutine_threadsafe(callback(*args, **kwargs), loop)
                        else:
                            try:
                                current_loop = asyncio.get_running_loop()
                                asyncio.run_coroutine_threadsafe(callback(*args, **kwargs), current_loop)
                            except RuntimeError:
                                # Fallback if no loop is running anywhere
                                asyncio.run(callback(*args, **kwargs))
                    else:
                        callback(*args, **kwargs)
                except Exception as e:
                    print(f"[EventBus] Error executing callback for event {event_name}: {e}")

    async def publish(self, event_name: str, /, *args, **kwargs):
        """
        Publica un evento asíncronamente y ejecuta todos los callbacks suscritos.
        """
        try:
            self._main_loop = asyncio.get_running_loop()
        except RuntimeError:
            pass

        if event_name in self._subscribers:
            for callback in self._subscribers[event_name]:
                try:
                    if asyncio.iscoroutinefunction(callback):
                        asyncio.create_task(callback(*args, **kwargs))
                    else:
                        loop = asyncio.get_running_loop()
                        loop.run_in_executor(None, lambda: callback(*args, **kwargs))
                except Exception as e:
                    print(f"[EventBus] Error executing callback for event {event_name}: {e}")

# Singleton instance
event_bus = EventBus()
