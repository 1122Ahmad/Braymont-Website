import sys, os
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(BASE_DIR))
os.environ['DJANGO_SETTINGS_MODULE'] = 'my_site.settings'

from django.core.wsgi import get_wsgi_application
application = get_wsgi_application()
